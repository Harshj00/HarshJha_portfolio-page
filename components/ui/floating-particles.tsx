'use client'

export function FloatingParticles({ count = 20 }: { count?: number }) {
  const particles = Array.from({ length: count }).map((_, i) => ({
    id: i,
    left: `${(i * 97.5) % 100}%`,
    top: `${((i * 71.3) % 100)}%`,
    size: 2 + (i % 3),
  }))

  const keyframes = `
    @keyframes float-up {
      0% { transform: translateY(0px); opacity: 0; }
      50% { opacity: 0.3; }
      100% { transform: translateY(-100px); opacity: 0; }
    }
  `

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <style>{keyframes}</style>
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-purple-500/20 blur-sm"
          style={{
            left: particle.left,
            top: particle.top,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float-up ${20 + (particle.id % 15)}s ease-in-out ${particle.id % 5}s infinite`,
          }}
        />
      ))}
    </div>
  )
}
