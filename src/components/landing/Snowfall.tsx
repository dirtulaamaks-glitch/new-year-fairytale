import { useMemo } from 'react';

const FLAKES = ['❄', '❅', '❆', '•'];

const Snowfall = () => {
  const flakes = useMemo(
    () =>
      Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 6 + Math.random() * 16,
        duration: 8 + Math.random() * 12,
        delay: Math.random() * -20,
        char: FLAKES[Math.floor(Math.random() * FLAKES.length)],
        opacity: 0.3 + Math.random() * 0.6,
      })),
    [],
  );

  return (
    <div className="snow" aria-hidden>
      {flakes.map((f) => (
        <span
          key={f.id}
          className="snowflake"
          style={{
            left: `${f.left}%`,
            fontSize: `${f.size}px`,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            opacity: f.opacity,
          }}
        >
          {f.char}
        </span>
      ))}
    </div>
  );
};

export default Snowfall;
