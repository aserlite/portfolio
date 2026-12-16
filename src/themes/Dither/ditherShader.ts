export const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const fragmentShader = `
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform float uMouseStrength;
  uniform vec3 uPalette[5];
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p *= 2.0;
      a *= 0.5;
    }
    return v;
  }

  // Bayer 4x4 ordonné, formule récursive compacte (valeurs dans [0, 1))
  float bayer2(vec2 a) {
    a = floor(a);
    return fract(dot(a, vec2(0.5, a.y * 0.75)));
  }
  float bayer4(vec2 a) {
    return bayer2(0.5 * a) * 0.25 + bayer2(a);
  }

  vec3 palette(float t) {
    vec3 c = mix(uPalette[0], uPalette[1], smoothstep(0.0, 0.25, t));
    c = mix(c, uPalette[2], smoothstep(0.25, 0.5, t));
    c = mix(c, uPalette[3], smoothstep(0.5, 0.75, t));
    c = mix(c, uPalette[4], smoothstep(0.75, 1.0, t));
    return c;
  }

  void main() {
    vec2 frag = gl_FragCoord.xy;
    vec2 uv = frag / uResolution;
    float aspect = uResolution.x / uResolution.y;
    vec2 p = vec2(uv.x * aspect, uv.y);

    // Champ animé lent — value noise hashé sur cellules entières : pas de wrap, pas de couture
    float t = fbm(p * 2.2 + vec2(uTime * 0.35, uTime * 0.22));
    t = t * 0.75 + 0.25 * fbm(p * 5.0 - uTime * 0.15);

    // Ripple doux qui suit la souris (attenuation exponentielle → propre au bord du quad)
    vec2 mp = vec2(uMouse.x * aspect, uMouse.y);
    float d = distance(p, mp);
    t += uMouseStrength * 0.35 * exp(-d * 4.0) * sin(d * 18.0 - uTime * 4.0);

    t = clamp(t, 0.0, 1.0);

    // Dithering Bayer ordonné sur les vrais pixels device
    float b = bayer4(frag);
    float idx = floor(t * 4.0 + b);
    vec3 col = palette(clamp(idx, 0.0, 4.0) / 4.0);

    gl_FragColor = vec4(col, 1.0);
  }
`;
