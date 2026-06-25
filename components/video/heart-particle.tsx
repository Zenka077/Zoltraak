'use client';

import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
}

export function HeartParticle({ x, y }: { x: number; y: number }) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < 5; i++) {
      newParticles.push({
        id: i,
        x: x + (Math.random() - 0.5) * 40,
        y: y + (Math.random() - 0.5) * 40,
      });
    }
    setParticles(newParticles);

    const timeout = setTimeout(() => {
      setParticles([]);
    }, 600);

    return () => clearTimeout(timeout);
  }, [x, y]);

  return (
    <>
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="animate-heart-pop fixed pointer-events-none"
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            zIndex: 999,
          }}
        >
          <span className="text-pink-500 text-xl">♥</span>
        </div>
      ))}
    </>
  );
}
