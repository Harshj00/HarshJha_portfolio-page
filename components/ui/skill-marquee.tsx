'use client'

interface SkillMarqueeProps {
  skills: string[]
  direction?: 'left' | 'right'
  speed?: number
  highlightedSkills?: string[]
}

const HIGHLIGHTED_SKILLS = ['Java', 'Spring Boot', 'React', 'Python', 'Oracle Cloud', 'Generative AI', 'Scikit-Learn', 'GitHub', 'Supabase', 'DBMS', 'LLMs', 'Hugging Face', 'Jupyter Notebook']

export function SkillMarquee({
  skills,
  direction = 'left',
  speed = 30,
  highlightedSkills = HIGHLIGHTED_SKILLS,
}: SkillMarqueeProps) {
  // Duplicate skills enough times to fill the screen without gaps
  const MIN_PILLS = 20
  const repeatCount = Math.max(1, Math.ceil(MIN_PILLS / skills.length))
  const paddedSkills = Array.from({ length: repeatCount }, () => skills).flat()
  const duplicatedSkills = [...paddedSkills, ...paddedSkills]

  const isHighlighted = (skill: string) => highlightedSkills.includes(skill)

  return (
    <div className="relative w-full overflow-hidden py-8 group">
      {/* Fade masks for smooth edge appearance */}
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black/100 via-black/50 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black/100 via-black/50 to-transparent z-10 pointer-events-none" />

      {/* Marquee container with CSS animation */}
      <div
        className="flex gap-4 w-max"
        style={{
          animation: `${direction === 'left' ? 'marquee-left' : 'marquee-right'} ${speed}s linear infinite`,
          animationPlayState: 'running',
        }}
      >
        {duplicatedSkills.map((skill, index) => (
          <div
            key={`${skill}-${index}`}
            className={`relative flex-shrink-0 px-5 py-3 rounded-full font-medium text-sm whitespace-nowrap transition-all duration-300 cursor-default ${
              isHighlighted(skill)
                ? 'bg-black/40 border border-purple-500/40 text-white hover:border-purple-400 hover:text-white hover:shadow-lg hover:shadow-purple-500/20'
                : 'bg-black/30 border border-white/15 text-white/80 hover:border-white/40 hover:text-white hover:shadow-lg hover:shadow-white/10'
            }`}
          >
            {/* Highlighted skills get a permanent subtle glow */}
            {isHighlighted(skill) && (
              <div className="absolute inset-0 rounded-full bg-purple-500/10 blur-lg -z-10 group-hover:bg-purple-500/20 transition-all duration-300" />
            )}

            {skill}
          </div>
        ))}
      </div>

      {/* Global CSS animations */}
      <style>{`
        @keyframes marquee-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  )
}
