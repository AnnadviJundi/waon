const PARTICLES = [
  { left: "12%", delay: "0s", duration: "18s" },
  { left: "24%", delay: "4s", duration: "22s" },
  { left: "39%", delay: "1.5s", duration: "20s" },
  { left: "57%", delay: "7s", duration: "24s" },
  { left: "73%", delay: "3s", duration: "19s" },
  { left: "86%", delay: "9s", duration: "23s" }
];

export default function SakuraLayer() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {PARTICLES.map((particle) => (
        <span
          className="sakura-particle absolute top-[-10%] h-3 w-3 rounded-full bg-[#BC9982]/10 blur-[1px]"
          key={`${particle.left}-${particle.delay}`}
          style={{
            left: particle.left,
            animationDelay: particle.delay,
            animationDuration: particle.duration
          }}
        />
      ))}
    </div>
  );
}
