'use client';

import { useCallback } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine } from "@tsparticles/engine";
import { useTheme } from "@/context/ThemeContext";

export default function ParticleBackground() {
  const { theme } = useTheme();

  const init = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  // Determine particle color based on theme
  const getParticleColor = () => {
    if (theme === 'theme-v1') return "#ffffff"; // White for dark theme
    if (theme === 'theme-v2') return "#22c55e"; // Neon green for cyberpunk
    if (theme === 'theme-v3') return "#111827"; // Dark gray for light minimalist
    if (theme === 'theme-v4') return "#6b7280"; // Gray for neumorphism
    return "#6b7280";
  };

  const particleColor = getParticleColor();

  return (
    <ParticlesProvider init={init}>
      <Particles
        id="tsparticles"
      options={{
        background: {
          color: {
            value: "transparent",
          },
        },
        fpsLimit: 120,
        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "grab",
            },
          },
          modes: {
            grab: {
              distance: 150,
              links: {
                opacity: 0.5,
              },
            },
          },
        },
        particles: {
          color: {
            value: particleColor,
          },
          links: {
            color: particleColor,
            distance: 150,
            enable: true,
            opacity: 0.2,
            width: 1,
          },
          move: {
            direction: "none",
            enable: true,
            outModes: {
              default: "bounce",
            },
            random: false,
            speed: 1,
            straight: false,
          },
          number: {
            density: {
              enable: true,
            },
            value: 60,
          },
          opacity: {
            value: 0.3,
          },
          shape: {
            type: "circle",
          },
          size: {
            value: { min: 1, max: 3 },
          },
        },
        detectRetina: true,
      }}
      className="absolute inset-0 z-[-1] pointer-events-auto"
    />
    </ParticlesProvider>
  );
}
