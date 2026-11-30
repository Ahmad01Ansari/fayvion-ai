"use client";

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface WarpMeshProps {
  color1?: string;
  color2?: string;
  speed?: number;
}

export function WarpMesh({ color1 = "#287BFF", color2 = "#00D4FF", speed = 0.5 }: WarpMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor1: { value: new THREE.Color(color1) },
      uColor2: { value: new THREE.Color(color2) },
      uSpeed: { value: speed }
    }),
    [color1, color2, speed]
  );

  useFrame((state) => {
    if (meshRef.current) {
      // @ts-ignore
      meshRef.current.material.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform vec3 uColor1;
          uniform vec3 uColor2;
          uniform float uSpeed;
          varying vec2 vUv;

          float hash(vec2 p) { return fract(1e4 * sin(17.0 * p.x + p.y * 0.1) * (0.1 + abs(sin(p.y * 13.0 + p.x)))); }
          float noise(vec2 x) {
            vec2 i = floor(x);
            vec2 f = fract(x);
            float a = hash(i);
            float b = hash(i + vec2(1.0, 0.0));
            float c = hash(i + vec2(0.0, 1.0));
            float d = hash(i + vec2(1.0, 1.0));
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
          }

          void main() {
            vec2 p = vUv * 2.0 - 1.0;
            
            // Flowing organic noise
            float n = noise(p * 3.0 - uTime * uSpeed);
            float n2 = noise(p * 2.0 + uTime * uSpeed * 0.5);
            
            // Create a glowing, morphing blob effect
            float d = length(p);
            float glow = exp(-d * 2.5) * (n * 0.5 + n2 * 0.5 + 0.2);
            
            vec3 color = mix(uColor1, uColor2, n2);
            
            // Pre-multiply alpha for additive blending
            gl_FragColor = vec4(color * glow * 1.5, glow * 0.8);
          }
        `}
        transparent={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}
