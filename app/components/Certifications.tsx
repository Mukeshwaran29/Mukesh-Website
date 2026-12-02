import { certifications } from '@/data/profile';
import { TiltGlowCard } from './TiltGlowCard';

export function Certifications() {
  return (
    <section id="certifications" className="section-container section-spacing border-t border-geist-border">
      <p className="text-[12px] font-medium tracking-wide uppercase text-geist-fg-tertiary mb-10">
        {certifications.title}
      </p>
      <div className="max-w-[780px] space-y-3">
        {certifications.items.map((cert, i) => {
          const isSeismic = cert.name.toLowerCase().includes('seismic');
          return (
            <TiltGlowCard key={i} featured={isSeismic}>
              <div className="flex items-start gap-3">
                <div
                  className={`mt-0.5 flex-shrink-0 w-8 h-8 rounded-geist flex items-center justify-center ${
                    isSeismic
                      ? 'bg-[#FE5000]/15 border border-[#FE5000]/40 shadow-[0_0_14px_rgba(254,80,0,0.22)]'
                      : 'bg-white/[0.06] border border-white/10'
                  }`}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={isSeismic ? 'text-[#FE5000]' : 'text-geist-fg-secondary'}>
                    <path d="M5.5 8.5L7.5 10.5L10.5 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <rect x="1.5" y="1.5" width="13" height="13" rx="3" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-[15px] font-semibold text-geist-fg">{cert.name}</h3>
                  {cert.date && <p className="text-[13px] text-geist-fg-tertiary mt-0.5">{cert.date}</p>}
                  {cert.description && <p className="text-[14px] text-geist-fg-secondary mt-2 leading-relaxed">{cert.description}</p>}
                  {cert.link && cert.link !== 'YOUR_LINK_HERE' && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-3 text-[13px] font-medium text-[#FF7A3D] hover:text-[#FF9D6E] hover:underline transition-colors"
                    >
                      View Certificate ↗
                    </a>
                  )}
                </div>
              </div>
            </TiltGlowCard>
          );
        })}
      </div>
    </section>
  );
}
