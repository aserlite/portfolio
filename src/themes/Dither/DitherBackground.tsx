import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree, advance } from '@react-three/fiber';
import { ditherConfig } from './config';
import { vertexShader, fragmentShader } from './ditherShader';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { usePageVisibility } from '../../hooks/usePageVisibility';
import './dither.css';

interface DitherQuadProps {
  staticFrame: boolean;
}

function DitherQuad({ staticFrame }: DitherQuadProps) {
  const { viewport, size } = useThree();
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const mouseTarget = useRef({ x: 0.5, y: 0.5 });
  const mouseSmooth = useRef({ x: 0.5, y: 0.5 });
  const strength = useRef(0);
  const strengthTarget = useRef(0);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uMouseStrength: { value: 0 },
      uPalette: { value: ditherConfig.palette.map((c) => new THREE.Color(c)) },
    }),
    []
  );

  useEffect(() => {
    if (staticFrame) advance(0, true); // une seule frame figée
  }, [staticFrame]);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseTarget.current = {
        x: e.clientX / window.innerWidth,
        y: 1 - e.clientY / window.innerHeight,
      };
      strengthTarget.current = 1;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  useFrame((state, delta) => {
    const m = materialRef.current;
    if (!m) return;

    m.uniforms.uTime.value =
      state.clock.getElapsedTime() * ditherConfig.animation.speed;
    m.uniforms.uResolution.value.set(size.width, size.height);

    // Ripple lissé (lerp) : aucun saut de position ni d'intensité
    mouseSmooth.current.x +=
      (mouseTarget.current.x - mouseSmooth.current.x) * 0.06;
    mouseSmooth.current.y +=
      (mouseTarget.current.y - mouseSmooth.current.y) * 0.06;
    strengthTarget.current = Math.max(0, strengthTarget.current - delta * 0.4);
    strength.current += (strengthTarget.current - strength.current) * 0.08;

    m.uniforms.uMouse.value.set(mouseSmooth.current.x, mouseSmooth.current.y);
    m.uniforms.uMouseStrength.value = strength.current;
  });

  return (
    <mesh>
      <planeGeometry args={[viewport.width, viewport.height]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export default function DitherBackground({
  isDiscreet = false,
}: {
  isDiscreet?: boolean;
}) {
  // Pattern maison généralisé via les hooks partagés (live) :
  // reduced-motion → frame statique, onglet caché → frameloop stoppé.
  const reduced = usePrefersReducedMotion();
  const visible = usePageVisibility();

  const frameloop = reduced || !visible ? 'never' : 'always';

  return (
    <>
      {/* Filtre SVG du portrait Home — monté uniquement quand le thème Dither est actif */}
      <svg
        width="0"
        height="0"
        style={{ position: 'absolute' }}
        aria-hidden="true"
      >
        <defs>
          <filter id="dither-portrait" colorInterpolationFilters="sRGB">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            {/* k2 sur l'image (dominante), k3 sur le bruit — entrées inversées */}
            <feComposite
              in="SourceGraphic"
              in2="noise"
              operator="arithmetic"
              k1="0"
              k2="0.85"
              k3="0.3"
              k4="0"
              result="mixed"
            />
            <feComponentTransfer in="mixed">
              <feFuncR type="discrete" tableValues="0 .25 .5 .75 1" />
              <feFuncG type="discrete" tableValues="0 .25 .5 .75 1" />
              <feFuncB type="discrete" tableValues="0 .25 .5 .75 1" />
              {/* le bruit feTurbulence pollue l'alpha : on la fige à 1 (opaque) */}
              <feFuncA type="discrete" tableValues="1" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: -1,
          pointerEvents: 'none',
          opacity: isDiscreet ? 0.35 : 1,
          transition: 'opacity 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <Canvas frameloop={frameloop} dpr={[1, ditherConfig.dprMax]}>
          <DitherQuad staticFrame={reduced} />
        </Canvas>
      </div>
    </>
  );
}
