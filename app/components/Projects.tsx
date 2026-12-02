import React from 'react';
import { projects } from '@/data/profile';
import { TiltGlowCard } from './TiltGlowCard';

function highlightMetrics(text: string): React.ReactNode {
  const metrics = ['50+ custom VBA macros', '15 minutes', '50+ hours'];
  const regex = new RegExp(`(${metrics.map((m) => m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  const parts = text.split(regex);

  return parts.map((part, idx) => {
    if (metrics.includes(part)) {
      return (
        <span
          key={idx}
          className="inline-flex items-center px-1.5 py-0.5 mx-0.5 rounded-md bg-[#FE5000]/15 border border-[#FE5000]/45 text-[#FF8A4C] font-semibold text-[13px] shadow-[0_0_12px_rgba(254,80,0,0.2)]"
        >
          {part}
        </span>
      );
    }
    return part;
  });
}

export function Projects() {
  return (
    <section id="projects" className="section-container section-spacing border-t border-geist-border">
      <p className="text-[12px] font-medium tracking-wide uppercase text-geist-fg-tertiary mb-10">
        {projects.title}
      </p>
      <div className="max-w-[780px] space-y-4">
        {projects.items.map((project, i) => (
          <TiltGlowCard key={i} featured>
            <div className="flex items-start gap-4">
              <div className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-geist bg-[#FE5000]/15 border border-[#FE5000]/35 flex items-center justify-center shadow-[0_0_18px_rgba(254,80,0,0.25)]">
                <svg width="17" height="17" viewBox="0 0 16 16" fill="none" className="text-[#FE5000]">
                  <path d="M8 2L2 5V11L8 14L14 11V5L8 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 5L8 8L14 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8 14V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-[16px] font-semibold text-geist-fg">{project.title}</h3>
                <p className="text-[13px] text-geist-fg-tertiary mt-0.5">{project.role}</p>
                <p className="text-[14px] text-geist-fg-secondary mt-3 leading-relaxed">
                  {highlightMetrics(project.description)}
                </p>
                <p className="text-[13px] text-geist-fg-tertiary mt-3">
                  <span className="font-semibold text-geist-fg-secondary">Tech Stack:</span> {project.techStack}
                </p>
                {project.link && project.link !== 'YOUR_LINK_HERE' && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-4 text-[13px] font-medium text-[#FF7A3D] hover:text-[#FF9D6E] drop-shadow-[0_0_10px_rgba(254,80,0,0.45)] hover:underline transition-colors"
                  >
                    View Project Details ↗
                  </a>
                )}
              </div>
            </div>
          </TiltGlowCard>
        ))}
      </div>
    </section>
  );
}
