import { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AsciiRenderer } from '@react-three/drei';
import * as THREE from 'three';
import StaticFrame from '../../components/StaticFrame';
import { useShouldAnimate } from '../../hooks/useShouldAnimate';
import styles from './Ascii.module.css';

function AsciiScene() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.5;
      meshRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1.5} />
      <mesh ref={meshRef}>
        <torusKnotGeometry args={[1.5, 0.4, 100, 16]} />
        <meshStandardMaterial color="#00ff00" />
      </mesh>
    </>
  );
}

function AsciiWrapper() {
  const { size } = useThree();
  if (size.width < 10 || size.height < 10) return null;
  return (
    <AsciiRenderer
      fgColor="#00ff00"
      bgColor="#000000"
      invert={true}
      resolution={0.15}
    />
  );
}

export default function AsciiBackground({
  isDiscreet = false,
}: {
  isDiscreet?: boolean;
}) {
  const animate = useShouldAnimate();

  return (
    <div
      className={styles.forceBundle}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none',
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 5] }}
        frameloop={animate ? 'always' : 'never'}
      >
        <color attach="background" args={['black']} />
        <AsciiScene />
        <AsciiWrapper />
        {!animate && <StaticFrame />}
      </Canvas>
      {isDiscreet && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 10,
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}
