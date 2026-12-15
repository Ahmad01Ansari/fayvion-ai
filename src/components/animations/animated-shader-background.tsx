"use client";

import React, { useRef, useMemo } from 'react';
import { View } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from 'three';
import { useWebGLSupport } from "@/lib/webgl";
import { HeroFallback2D } from "./HeroFallback2D";

function HeroShaderMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { size } = useThree();
  
  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      resolution: { value: new THREE.Vector2(size.width, size.height) }
    }),
    [size]
  );

  useFrame((state) => {
    if (meshRef.current) {
      // @ts-ignore
      meshRef.current.material.uniforms.time.value = state.clock.elapsedTime;
      // @ts-ignore
      meshRef.current.material.uniforms.resolution.value.set(size.width, size.height);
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
          precision highp float;
          uniform vec2 resolution;
          uniform float time;

          #define FC gl_FragCoord.xy
          #define T time
          #define R resolution
          #define MN min(R.x,R.y)

          // Returns a pseudo random number for a given point (white noise)
          float rnd(vec2 p) {
            p=fract(p*vec2(12.9898,78.233));
            p+=dot(p,p+34.56);
            return fract(p.x*p.y);
          }

          // Returns a pseudo random number for a given point (value noise)
          float noise(in vec2 p) {
            vec2 i=floor(p), f=fract(p), u=f*f*(3.-2.*f);
            float
            a=rnd(i),
            b=rnd(i+vec2(1.0,0.0)),
            c=rnd(i+vec2(0.0,1.0)),
            d=rnd(i+1.0);
            return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);
          }

          // Returns a pseudo random number for a given point (fractal noise)
          float fbm(vec2 p) {
            float t=0.0, a=1.0; 
            mat2 m=mat2(1.0,-0.5,0.2,1.2);
            for (int i=0; i<5; i++) {
              t+=a*noise(p);
              p*=2.0*m;
              a*=0.5;
            }
            return t;
          }

          float clouds(vec2 p) {
            float d=1.0, t=0.0;
            for (float i=0.0; i<3.0; i++) {
              float a=d*fbm(i*10.0+p.x*0.2+0.2*(1.0+i)*p.y+d+i*i+p);
              t=mix(t,d,a);
              d=a;
              p*=2.0/(i+1.0);
            }
            return t;
          }

          void main(void) {
            vec2 uv=(FC-0.5*R)/MN;
            vec2 st=uv*vec2(2.0,1.0);
            vec3 col=vec3(0.0);
            float bg=clouds(vec2(st.x+T*0.5,-st.y));
            uv*=1.0-0.3*(sin(T*0.2)*0.5+0.5);
            for (float i=1.0; i<12.0; i++) {
              uv+=0.1*cos(i*vec2(0.1+0.01*i, 0.8)+i*i+T*0.5+0.1*uv.x);
              vec2 p=uv;
              float d=length(p);
              col+=0.00125/d*(cos(sin(i)*vec3(1.0,2.0,3.0))+1.0);
              float b=noise(i+p+bg*1.731);
              col+=0.002*b/length(max(p,vec2(b*p.x*0.02,p.y)));
              col=mix(col,vec3(bg*0.04,bg*0.12,bg*0.26),d);
            }
            gl_FragColor=vec4(col,1.0);
          }
        `}
        depthWrite={false}
      />
    </mesh>
  );
}

export const AnimatedShaderBackground = () => {
  const hasWebGL = useWebGLSupport();

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {hasWebGL ? (
        <View className="w-full h-full">
          <HeroShaderMesh />
        </View>
      ) : (
        <HeroFallback2D />
      )}
    </div>
  );
};
