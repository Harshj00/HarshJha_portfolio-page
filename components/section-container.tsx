import React from 'react'

interface SectionContainerProps {
  children: React.ReactNode
  className?: string
}

export function SectionContainer({ children, className = '' }: SectionContainerProps) {
  return (
    <section className={`relative py-24 lg:py-32 ${className}`}>
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-20">
        {children}
      </div>
    </section>
  )
}
