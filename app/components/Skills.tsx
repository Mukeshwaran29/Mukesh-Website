import { skills } from '@/data/profile';
import { TiltGlowCard } from './TiltGlowCard';

const categoryStyles: Record<number, string> = {
  0: 'bg-white/[0.06] text-geist-fg border border-white/15',
  1: 'bg-[#FE5000]/12 text-[#FF8A4C] border border-[#FE5000]/30 shadow-[0_0_12px_rgba(254,80,0,0.10)]',
  2: 'bg-[#FE5000]/10 text-[#FFA370] border border-white/15',
  3: 'bg-white/[0.04] text-geist-fg-secondary border border-white/10',
};

export function Skills() {
  return (
    <section id="skills" className="section-container section-spacing border-t border-geist-border">
      <p className="text-[12px] font-medium tracking-wide uppercase text-geist-fg-tertiary mb-10">
        {skills.title}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {skills.categories.map((cat, i) => {
          const basePill = categoryStyles[i] || categoryStyles[0];
          return (
            <TiltGlowCard key={i}>
              <h3 className="text-[13px] font-medium text-geist-fg mb-4">{cat.name}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((skill, j) => {
                  const isSeismicOrAuto = /seismic|automation/i.test(skill);
                  const pillClass = isSeismicOrAuto
                    ? 'bg-[#FE5000]/15 text-[#FF8A4C] border border-[#FE5000]/40 shadow-[0_0_14px_rgba(254,80,0,0.18)]'
                    : basePill;
                  return (
                    <span
                      key={j}
                      className={`inline-flex items-center px-2.5 py-1 text-[12px] font-medium rounded-full transition-colors ${pillClass}`}
                    >
                      {skill}
                    </span>
                  );
                })}
              </div>
            </TiltGlowCard>
          );
        })}
      </div>
    </section>
  );
}
