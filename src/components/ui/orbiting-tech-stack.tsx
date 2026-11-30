"use client";

import React, { useEffect, useState, memo } from 'react';
import { FayvionMark } from './FayvionMark';
import Image from 'next/image';

type GlowColor = 'cyan' | 'purple' | 'orange';

interface SkillConfig {
  id: string;
  orbitRadius: number;
  size: number;
  speed: number;
  phaseShift: number;
  glowColor: GlowColor;
  label: string;
  logo: string;
}

interface OrbitingSkillProps {
  config: SkillConfig;
  angle: number;
}

interface GlowingOrbitPathProps {
  radius: number;
  glowColor?: GlowColor;
  animationDelay?: number;
}

const glowColors = {
  cyan: {
    primary: 'rgba(0, 229, 255, 0.4)',
    secondary: 'rgba(0, 229, 255, 0.2)',
    border: 'rgba(0, 229, 255, 0.3)',
    shadow: '#00E5FF',
  },
  purple: {
    primary: 'rgba(147, 51, 234, 0.4)',
    secondary: 'rgba(147, 51, 234, 0.2)',
    border: 'rgba(147, 51, 234, 0.3)',
    shadow: '#9333EA',
  },
  orange: {
    primary: 'rgba(40, 123, 255, 0.4)',
    secondary: 'rgba(0, 212, 255, 0.2)',
    border: 'rgba(40, 123, 255, 0.3)',
    shadow: '#00D4FF',
  }
};

const OrbitingSkill = memo(({ config, angle }: OrbitingSkillProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const { orbitRadius, size, label, logo, glowColor } = config;

  const x = mounted ? Math.round(Math.cos(angle) * orbitRadius * 100) / 100 : 0;
  const y = mounted ? Math.round(Math.sin(angle) * orbitRadius * 100) / 100 : 0;

  const color = glowColors[glowColor];

  return (
    <div
      className="absolute top-1/2 left-1/2 transition-all duration-300 ease-out"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        transform: `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0)`,
        zIndex: isHovered ? 20 : 10,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`
          relative w-full h-full p-1.5 bg-obsidian/80 backdrop-blur-md border border-border-dim
          rounded-full flex items-center justify-center
          transition-all duration-300 cursor-pointer group
          ${isHovered ? 'scale-125 shadow-2xl z-50' : 'shadow-lg hover:shadow-xl'}
        `}
        style={{
          boxShadow: isHovered
            ? `0 0 30px ${color.primary}, 0 0 60px ${color.secondary}`
            : undefined
        }}
      >
        <div className="relative w-full h-full flex items-center justify-center p-2.5 bg-white rounded-full overflow-hidden transition-colors shadow-inner">
            {/* Using solid white pad so colored SimpleIcons pop perfectly */}
            <img src={logo} alt={label} className="w-full h-full object-contain" />
        </div>
        
        {isHovered && (
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-obsidian border border-border-dim rounded-sm text-[10px] font-mono text-white whitespace-nowrap shadow-xl z-50 uppercase tracking-widest pointer-events-none">
            {label}
          </div>
        )}
      </div>
    </div>
  );
});
OrbitingSkill.displayName = 'OrbitingSkill';

const GlowingOrbitPath = memo(({ radius, glowColor = 'cyan', animationDelay = 0 }: GlowingOrbitPathProps) => {
  const colors = glowColors[glowColor] || glowColors.cyan;

  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
      style={{
        width: `${radius * 2}px`,
        height: `${radius * 2}px`,
        animationDelay: `${animationDelay}s`,
      }}
    >
      <div
        className="absolute inset-0 rounded-full animate-pulse"
        style={{
          background: `radial-gradient(circle, transparent 30%, ${colors.secondary} 70%, ${colors.primary} 100%)`,
          boxShadow: `0 0 60px ${colors.primary}, inset 0 0 60px ${colors.secondary}`,
          animation: 'pulse 4s ease-in-out infinite',
          animationDelay: `${animationDelay}s`,
          opacity: 0.15,
        }}
      />
      <div
        className="absolute inset-0 rounded-full"
        style={{
          border: `1px solid ${colors.border}`,
          boxShadow: `inset 0 0 20px ${colors.secondary}`,
          opacity: 0.5,
        }}
      />
    </div>
  );
});
GlowingOrbitPath.displayName = 'GlowingOrbitPath';

export function OrbitingTechStack({ logos }: { logos: { name: string, logo: string }[] }) {
  const [time, setTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    let animationFrameId: number;
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      setTime(prevTime => prevTime + deltaTime);
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  // Dynamically distribute logos into orbits
  const generateConfigs = () => {
    const configs: SkillConfig[] = [];
    if (!logos || logos.length === 0) return configs;

    // Distribute into 3 rings based on amount
    const innerCount = Math.min(logos.length, 4);
    const middleCount = Math.max(0, Math.min(logos.length - innerCount, 6));
    const outerCount = Math.max(0, logos.length - innerCount - middleCount);

    let currentIndex = 0;

    // Inner Orbit (Radius 100)
    for (let i = 0; i < innerCount; i++) {
      configs.push({
        id: logos[currentIndex].name,
        orbitRadius: 100,
        size: 48,
        speed: 0.8,
        phaseShift: (i * 2 * Math.PI) / innerCount,
        glowColor: 'cyan',
        label: logos[currentIndex].name,
        logo: logos[currentIndex].logo,
      });
      currentIndex++;
    }

    // Middle Orbit (Radius 180)
    for (let i = 0; i < middleCount; i++) {
      configs.push({
        id: logos[currentIndex].name,
        orbitRadius: 180,
        size: 56,
        speed: -0.5,
        phaseShift: (i * 2 * Math.PI) / middleCount,
        glowColor: 'orange',
        label: logos[currentIndex].name,
        logo: logos[currentIndex].logo,
      });
      currentIndex++;
    }

    // Outer Orbit (Radius 260)
    if (outerCount > 0) {
      for (let i = 0; i < outerCount; i++) {
        configs.push({
          id: logos[currentIndex].name,
          orbitRadius: 260,
          size: 64,
          speed: 0.3,
          phaseShift: (i * 2 * Math.PI) / outerCount,
          glowColor: 'purple',
          label: logos[currentIndex].name,
          logo: logos[currentIndex].logo,
        });
        currentIndex++;
      }
    }

    return configs;
  };

  const skillsConfig = generateConfigs();
  const orbitRadii = Array.from(new Set(skillsConfig.map(c => c.orbitRadius)));

  return (
    <div 
      className="relative w-full h-[600px] flex items-center justify-center overflow-visible"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Central "Core" Icon */}
      <div className="w-24 h-24 bg-surface-100 border border-border-dim rounded-full flex items-center justify-center z-10 relative shadow-2xl">
        <div className="absolute inset-0 rounded-full bg-accent-orange/20 blur-xl animate-pulse"></div>
        <div className="absolute inset-0 rounded-full bg-accent-neon/20 blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="relative z-10 flex items-center justify-center">
            <FayvionMark size={44} />
        </div>
      </div>

      {/* Render glowing orbit paths */}
      {orbitRadii.map((radius, idx) => (
        <GlowingOrbitPath
          key={`path-${radius}`}
          radius={radius}
          glowColor={idx === 0 ? 'cyan' : idx === 1 ? 'orange' : 'purple'}
          animationDelay={idx * 1.5}
        />
      ))}

      {/* Render orbiting skill icons */}
      {skillsConfig.map((config) => {
        const angle = time * config.speed + (config.phaseShift || 0);
        return (
          <OrbitingSkill
            key={config.id}
            config={config}
            angle={angle}
          />
        );
      })}
    </div>
  );
}
