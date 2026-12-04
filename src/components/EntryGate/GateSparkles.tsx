/*
 * Glowing golden points drifting and twinkling over the whole gate screen, behind the temple.
 * Positions come from a fixed pseudo-random sequence (same on server and client) and are
 * rounded, so the server HTML matches the browser exactly. Three sizes for a little depth:
 * many tiny far-away points, some medium, a few large soft ones.
 */
const COUNT = 90;

const rand = (i: number, s: number) => {
  const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const fixed = (v: number) => v.toFixed(2);

const SPARKLES = Array.from({ length: COUNT }, (_, i) => {
  const tier = rand(i, 6);
  // 60% tiny, 30% medium, 10% large
  const size = tier < 0.6 ? 1.5 + rand(i, 3) * 1.5 : tier < 0.9 ? 3 + rand(i, 3) * 1.5 : 5 + rand(i, 3) * 2;
  return {
    left: `${fixed(rand(i, 1) * 100)}%`,
    top: `${fixed(3 + rand(i, 2) * 92)}%`,
    size: `${fixed(size)}px`,
    glow: `${fixed(size * 2.2)}px`,
    delay: `${fixed(rand(i, 4) * 6)}s`,
    dur: `${fixed(3 + rand(i, 5) * 4)}s`,
  };
});

export default function GateSparkles() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {SPARKLES.map((s, i) => (
        <span
          key={i}
          className="absolute size-(--s) rounded-full bg-gold-light shadow-[0_0_var(--g)_var(--s)_rgba(255,214,150,0.75)] motion-safe:animate-twinkle motion-reduce:opacity-60"
          style={
            {
              left: s.left,
              top: s.top,
              "--s": s.size,
              "--g": s.glow,
              animationDelay: s.delay,
              animationDuration: s.dur,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
