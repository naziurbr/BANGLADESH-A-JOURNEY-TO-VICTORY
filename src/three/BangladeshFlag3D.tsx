import React, { useMemo, useRef, useState, useEffect, Component } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FlagProps {
  windBoost?: number;
  pointerX?: number;
  pointerY?: number;
  opacity?: number;
  reducedMotion?: boolean;
  className?: string;
  showPole?: boolean;
  scale?: number;
}

// Official Bangladesh Flag Rules (1972):
// Ratio 10:6 (width:height). Forest Green #006A4E, Crimson Red Disc #F42A41.
// Disc radius = 1/5 of flag length (0.20 * width).
// Disc center = 9/20 (0.45) from hoist (left), 0.50 vertically — visually centered when waving.

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uWind;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying float vWave;
  varying vec3 vNormalApprox;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Pin tightly along hoist edge (uv.x = 0)
    float hoistPin = smoothstep(0.0, 0.14, uv.x);
    float edgeAmp = pow(uv.x, 1.15);

    float wave1 = sin(uv.x * 5.2 - uTime * (2.2 + uWind * 0.9) + uv.y * 1.4) * 0.24;
    float wave2 = sin(uv.x * 9.8 - uTime * (3.6 + uWind * 1.2) - uv.y * 2.6) * 0.085;
    float wave3 = cos(uv.y * 4.2 - uTime * 1.4 + uv.x * 2.4) * 0.045;
    float windGust = sin(uTime * 0.85 + uv.x * 1.8) * 0.06 * uWind;

    float zDisp = (wave1 + wave2 + wave3 + windGust) * hoistPin * (0.45 + 0.85 * edgeAmp);
    zDisp += (uPointer.x * 0.22 + uPointer.y * 0.08) * edgeAmp;

    // Subtle fabric foreshortening & natural gravity droop at fly edge
    pos.x -= abs(zDisp) * 0.09 * uv.x;
    pos.y -= edgeAmp * 0.14 * (1.0 - 0.18 * uWind) + sin(uv.x * 4.0 - uTime * 2.1) * 0.03 * hoistPin;
    pos.z += zDisp;

    // Approximate wave slope for crisp cloth fold lighting
    float slopeX = cos(uv.x * 5.2 - uTime * (2.2 + uWind * 0.9) + uv.y * 1.4) * 0.55
                 + cos(uv.x * 9.8 - uTime * (3.6 + uWind * 1.2) - uv.y * 2.6) * 0.25;
    float slopeY = cos(uv.x * 5.2 - uTime * (2.2 + uWind * 0.9) + uv.y * 1.4) * 0.16;

    vWave = zDisp;
    vNormalApprox = normalize(vec3(-slopeX * hoistPin, -slopeY * hoistPin, 1.0));

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uOpacity;
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;
  varying vec3 vNormalApprox;

  void main() {
    // Official proportions 10:6 -> aspect = 1.66667
    vec2 aspectUv = vec2(vUv.x * 1.66667, vUv.y);
    // Center at 9/20 of width = 0.45 * 1.66667 = 0.75, y = 0.5
    vec2 discCenter = vec2(0.45 * 1.66667, 0.50);
    // Radius = 1/5 of length = 0.2 * 1.66667 = 0.33333
    float dist = length(aspectUv - discCenter);
    float discMask = 1.0 - smoothstep(0.327, 0.336, dist);

    // Rich bottle green #006A4E & luminous crimson red #F42A41
    vec3 greenCol = vec3(0.0, 0.416, 0.306);
    vec3 redCol   = vec3(0.957, 0.165, 0.255);
    vec3 baseCol  = mix(greenCol, redCol, discMask);

    // Woven silk/cotton micro-grain
    float weave = (sin(vUv.x * 260.0) * sin(vUv.y * 160.0)) * 0.018;
    baseCol += weave;

    // Dramatic museum rim & key light across cloth folds
    vec3 lightDir = normalize(vec3(-0.35, 0.55, 0.82));
    vec3 rimDir   = normalize(vec3(0.65, 0.25, 0.45));
    float diff = clamp(dot(vNormalApprox, lightDir), 0.0, 1.0);
    float rim  = pow(1.0 - clamp(dot(vNormalApprox, vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 2.2);
    float spec = pow(clamp(dot(reflect(-lightDir, vNormalApprox), vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 18.0);

    // Subtle fabric fold shadows
    float foldShade = 0.62 + diff * 0.58 + vWave * 0.28;
    vec3 lit = baseCol * foldShade;
    lit += vec3(1.0, 0.94, 0.90) * spec * 0.14;
    lit += mix(vec3(0.05, 0.45, 0.34), vec3(1.0, 0.32, 0.38), discMask) * rim * 0.22;

    // Slight warm crimson edge stitch / hoist shadow
    float hoistShadow = smoothstep(0.0, 0.04, vUv.x) * 0.28 + 0.72;
    lit *= hoistShadow;

    // Subtle warm glow on the red disc so it breathes emotionally in dark scenes
    lit += redCol * discMask * (0.08 + 0.03 * sin(uTime * 1.4));

    gl_FragColor = vec4(lit, uOpacity);
  }
`;

const WavingFlagMesh: React.FC<{
  windBoost: number;
  pointerX: number;
  pointerY: number;
  opacity: number;
  reducedMotion: boolean;
  showPole: boolean;
  scale: number;
}> = ({ windBoost, pointerX, pointerY, opacity, reducedMotion, showPole, scale }) => {
  const matRef = useRef<THREE.ShaderMaterial | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uWind: { value: 0.4 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uOpacity: { value: opacity },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += reducedMotion ? dt * 0.18 : dt;
      matRef.current.uniforms.uWind.value = THREE.MathUtils.lerp(
        matRef.current.uniforms.uWind.value,
        0.45 + windBoost,
        0.06
      );
      matRef.current.uniforms.uPointer.value.x = THREE.MathUtils.lerp(
        matRef.current.uniforms.uPointer.value.x,
        pointerX,
        0.08
      );
      matRef.current.uniforms.uPointer.value.y = THREE.MathUtils.lerp(
        matRef.current.uniforms.uPointer.value.y,
        pointerY,
        0.08
      );
      matRef.current.uniforms.uOpacity.value = THREE.MathUtils.lerp(
        matRef.current.uniforms.uOpacity.value,
        opacity,
        0.08
      );
    }

    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        -0.14 + pointerX * 0.16,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.04 + pointerY * -0.08,
        0.05
      );
    }
  });

  // 10:6 official aspect ratio => width 4.0, height 2.4
  const width = 4.0;
  const height = 2.4;

  return (
    <group ref={groupRef} scale={scale} position={[showPole ? 0.15 : 0, 0.05, 0]}>
      {showPole && (
        <group position={[-width / 2 - 0.05, -0.65, 0]}>
          <mesh>
            <cylinderGeometry args={[0.036, 0.048, 4.1, 16]} />
            <meshStandardMaterial color="#b9b4a8" metalness={0.75} roughness={0.35} transparent opacity={opacity} />
          </mesh>
          <mesh position={[0, 2.08, 0]}>
            <sphereGeometry args={[0.075, 20, 20]} />
            <meshStandardMaterial color="#d8c89e" metalness={0.85} roughness={0.22} transparent opacity={opacity} />
          </mesh>
        </group>
      )}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[width, height, 64, 40]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
};

// Graceful SVG fallback when WebGL is unavailable or encounters context loss
const FlagSvgFallback: React.FC<{ opacity: number; reducedMotion: boolean; showPole: boolean }> = ({
  opacity,
  reducedMotion,
  showPole,
}) => (
  <div
    className="w-full h-full flex items-center justify-center pointer-events-none select-none"
    style={{ opacity }}
    role="img"
    aria-label="National Flag of Bangladesh"
  >
    <div className={`relative flex items-start ${reducedMotion ? '' : 'flag-fallback-wave'}`}>
      {showPole && (
        <div className="w-1.5 h-56 sm:h-72 rounded-full bg-gradient-to-b from-[#d8c89e] via-[#9c9689] to-[#2e332f] shadow-lg mr-0.5 -mt-1" />
      )}
      <svg
        viewBox="0 0 1000 600"
        className="w-60 sm:w-80 md:w-[420px] h-auto rounded-[2px] shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
      >
        <defs>
          <linearGradient id="bdFlagShade" x1="0%" y1="0%" x2="100%" y2="15%">
            <stop offset="0%" stopColor="rgba(0,0,0,0.22)" />
            <stop offset="28%" stopColor="rgba(255,255,255,0.12)" />
            <stop offset="56%" stopColor="rgba(0,0,0,0.18)" />
            <stop offset="82%" stopColor="rgba(255,255,255,0.08)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0.24)" />
          </linearGradient>
        </defs>
        <rect width="1000" height="600" fill="#006A4E" />
        {/* Official 9/20 hoist offset (450, 300) and radius 1/5 length (200) */}
        <circle cx="450" cy="300" r="200" fill="#F42A41" />
        <rect width="1000" height="600" fill="url(#bdFlagShade)" />
      </svg>
    </div>
  </div>
);

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export const BangladeshFlag3D: React.FC<FlagProps> = ({
  windBoost = 0,
  pointerX = 0,
  pointerY = 0,
  opacity = 1,
  reducedMotion = false,
  className = '',
  showPole = true,
  scale = 1,
}) => {
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    setWebglOk(detectWebGL());
  }, []);

  const fallback = <FlagSvgFallback opacity={opacity} reducedMotion={reducedMotion} showPole={showPole} />;

  if (!webglOk) {
    return <div className={className}>{fallback}</div>;
  }

  return (
    <div className={className} aria-label="Animated 3D National Flag of Bangladesh" role="img">
      <WebGLErrorBoundary fallback={fallback}>
        <Canvas
          camera={{ position: [0, 0.05, 5.2], fov: 38 }}
          dpr={[1, 1.75]}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setWebglOk(false);
            });
          }}
        >
          <ambientLight intensity={0.75} />
          <directionalLight position={[-3, 4, 5]} intensity={1.25} color="#fff6ec" />
          <directionalLight position={[4, -2, 3]} intensity={0.45} color="#f42a41" />
          <WavingFlagMesh
            windBoost={windBoost}
            pointerX={pointerX}
            pointerY={pointerY}
            opacity={opacity}
            reducedMotion={reducedMotion}
            showPole={showPole}
            scale={scale}
          />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
};
