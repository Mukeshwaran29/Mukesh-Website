import { education } from '@/data/profile';
import { TiltGlowCard } from './TiltGlowCard';

export function Education() {
  return (
    <section id="education" className="section-container section-spacing border-t border-geist-border">
      <p className="text-[12px] font-medium tracking-wide uppercase text-geist-fg-tertiary mb-10">
        {education.title}
      </p>
      <div className="max-w-[780px] space-y-4">
        {education.items.map((item, i) => (
          <TiltGlowCard key={i}>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 className="text-[15px] font-semibold text-geist-fg">{item.degree}</h3>
                <p className="text-[14px] text-geist-fg-secondary mt-0.5">{item.school}</p>
              </div>
              <div className="flex items-center gap-3 text-[13px] text-geist-fg-tertiary">
                {item.year && <span>{item.year}</span>}
                {item.year && item.grade && <span className="w-[1px] h-3 bg-geist-border" />}
                {item.grade && <span>{item.grade}</span>}
              </div>
            </div>
          </TiltGlowCard>
        ))}
      </div>
    </section>
  );
}
