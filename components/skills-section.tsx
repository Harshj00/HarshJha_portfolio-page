'use client'

import { SectionHeader } from '@/components/ui/section-header'
import { SkillMarquee } from '@/components/ui/skill-marquee'

// All skills organized for marquee rows
const allSkills = [
  'Java',
  'Spring',
  'Python',
  'C',
  'C++',
  'JavaScript',
  'TypeScript',
  'SQL',
  'Spring Boot',
  'React',
  'Next.js',
  'Tailwind CSS',
  'HTML',
  'CSS',
  'Node.js',
  'REST APIs',
  'PostgreSQL',
  'MySQL',
  'MongoDB',
  'Docker',
  'Git',
  'GitHub',
  'Linux/Unix',
  'Bash',
  'Oracle Cloud Infrastructure',
  'AWS',
  'PyTorch',
  'TensorFlow',
  'Scikit-Learn',
  'Pandas',
  'NumPy',
  'FastAPI',
  'Flask',
  'OpenCV',
  'Hugging Face',
  'Matplotlib',
  'Seaborn',
  'Generative AI',
  'LLMs',
  'RAG',
  'Vector Databases',
  'NVIDIA NIM',
  'Agentic AI',
  'Data Structures & Algorithms',
  'OOP',
  'System Design',
  'DBMS',
  'Agile/Scrum',
  'VS Code',
  'Figma',
  'Postman',
  'Jupyter Notebook',
  'Google Colab',
  'JUnit',
  'Supabase',
  'EDA',
  'Google Colab',
]

// Split skills into rows for different screen sizes
const getSkillRows = (rowCount: number) => {
  const skillsPerRow = Math.ceil(allSkills.length / rowCount)
  return Array.from({ length: rowCount }, (_, i) =>
    allSkills.slice(i * skillsPerRow, (i + 1) * skillsPerRow)
  )
}

export function SkillsSection() {
  const desktopRows = getSkillRows(5)
  const tabletRows = getSkillRows(4)
  const mobileRows = getSkillRows(3)

  return (
    <section
      className="relative py-24 md:py-40 px-4 sm:px-6 lg:px-8 bg-transparent border-b border-white/8 overflow-hidden"
      id="skills"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Dotted grid background */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(168,85,247,0.15) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />

        {/* Soft purple glows in corners */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <SectionHeader
          number="02"
          title="SKILLS"
          description="Technical Arsenal"
        />

        {/* Desktop: 5 rows */}
        <div className="hidden lg:block space-y-2">
          {desktopRows.map((row, index) => (
            <SkillMarquee
              key={`desktop-${index}`}
              skills={row}
              direction={index % 2 === 0 ? 'left' : 'right'}
              speed={30 + index * 3}
            />
          ))}
        </div>

        {/* Tablet: 4 rows */}
        <div className="hidden md:block lg:hidden space-y-2">
          {tabletRows.map((row, index) => (
            <SkillMarquee
              key={`tablet-${index}`}
              skills={row}
              direction={index % 2 === 0 ? 'left' : 'right'}
              speed={28 + index * 2}
            />
          ))}
        </div>

        {/* Mobile: 3 rows */}
        <div className="md:hidden space-y-2">
          {mobileRows.map((row, index) => (
            <SkillMarquee
              key={`mobile-${index}`}
              skills={row}
              direction={index % 2 === 0 ? 'left' : 'right'}
              speed={25 + index * 2}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
