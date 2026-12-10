"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = /* glsl */ `
  void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointer;
  uniform vec3 uColor;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uResolution.xy;
    vec2 p = uv;
    p.x *= uResolution.x / uResolution.y;

    float t = uTime * 0.05;
    float n1 = snoise(p * 1.1 + t);
    float n2 = snoise(p * 2.2 - t * 0.7 + n1 * 0.8);

    float glow = pow(max(n2, 0.0), 3.0);
    vec2 center = vec2(0.64, 0.72) + uPointer * vec2(0.045, 0.03);
    float radial = smoothstep(1.1, 0.0, distance(uv, center));

    float mask = glow * radial;
    vec3 color = uColor * mask * 1.15;

    gl_FragColor = vec4(color, mask * 0.6);
  }
`;

const pointsVertexShader = /* glsl */ `
  uniform float uPixelSize;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float distanceToCamera = clamp(-mvPosition.z, 2.2, 11.0);

    gl_PointSize = uPixelSize * (6.0 / distanceToCamera);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const pointsFragmentShader = /* glsl */ `
  precision highp float;

  uniform vec3 uColor;
  uniform float uOpacity;

  void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);
    float distanceToCenter = length(coord);

    if (distanceToCenter > 0.5) discard;

    float alpha = smoothstep(0.5, 0.08, distanceToCenter) * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

function pseudoRandom(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function Aurora() {
  const material = useRef<THREE.ShaderMaterial>(null);
  const { size } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uColor: { value: new THREE.Color("#c2c5cb") },
    }),
    [],
  );

  useFrame((state) => {
    const current = material.current;
    if (!current) return;

    current.uniforms.uTime.value = state.clock.elapsedTime;
    current.uniforms.uResolution.value.set(size.width, size.height);
    current.uniforms.uPointer.value.lerp(state.pointer, 0.04);
  });

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function Particles({
  count = 1300,
  radius = [2.4, 6.4],
  color = "#c2c5cb",
  size = 4.2,
  opacity = 0.55,
  speed = 0.018,
}: {
  count?: number;
  radius?: [number, number];
  color?: string;
  size?: number;
  opacity?: number;
  speed?: number;
}) {
  const group = useRef<THREE.Points>(null);
  const [minRadius, maxRadius] = radius;

  const uniforms = useMemo(
    () => ({
      uPixelSize: { value: size },
      uColor: { value: new THREE.Color(color) },
      uOpacity: { value: opacity },
    }),
    [size, color, opacity],
  );

  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i += 1) {
      const ring = minRadius + pseudoRandom(i * 3.1) * (maxRadius - minRadius);
      const angle = pseudoRandom(i * 7.7 + 1.3) * Math.PI * 2;
      const height = (pseudoRandom(i * 13.3 + 2.1) - 0.5) * 5.2;

      positions[i * 3] = Math.cos(angle) * ring;
      positions[i * 3 + 1] = height;
      positions[i * 3 + 2] = Math.sin(angle) * ring - 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    return geo;
  }, [count, minRadius, maxRadius]);

  useFrame((state, delta) => {
    const points = group.current;
    if (!points) return;

    points.rotation.y += delta * speed;
    points.rotation.x = THREE.MathUtils.lerp(
      points.rotation.x,
      state.pointer.y * 0.08,
      0.03,
    );
    points.position.x = THREE.MathUtils.lerp(
      points.position.x,
      state.pointer.x * 0.4,
      0.03,
    );
    points.position.y = THREE.MathUtils.lerp(
      points.position.y,
      state.pointer.y * 0.18,
      0.03,
    );
  });

  return (
    <points ref={group} geometry={geometry}>
      <shaderMaterial
        vertexShader={pointsVertexShader}
        fragmentShader={pointsFragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function HeroScene({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: "high-performance",
      }}
      camera={{ position: [0, 0, 6], fov: 50 }}
      eventSource={document.body}
      className="!absolute inset-0"
    >
      <Aurora />
      <Particles />
      <Particles
        count={450}
        radius={[1.6, 4.2]}
        color="#ffffff"
        size={2.8}
        opacity={0.3}
        speed={-0.012}
      />
    </Canvas>
  );
}
