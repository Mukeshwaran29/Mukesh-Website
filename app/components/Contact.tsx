import { contact } from '@/data/profile';
import { TiltGlowCard } from './TiltGlowCard';

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-geist-border">
      {/* Soft white / Seismic Orange ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 25% 50%, rgba(254, 80, 0, 0.10), transparent 70%), radial-gradient(ellipse 50% 50% at 80% 30%, rgba(255, 255, 255, 0.06), transparent 70%)',
        }}
      />
      <div className="section-container section-spacing relative z-10">
        <div className="max-w-[780px]">
          <p className="text-[12px] font-medium tracking-wide uppercase text-geist-fg-tertiary mb-4">
            {contact.title}
          </p>
          <h2 className="heading-2 mb-4 text-geist-fg">{contact.subtitle}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8">
            <TiltGlowCard href={`mailto:${contact.email}`}>
              <p className="text-[12px] font-medium tracking-wide uppercase text-geist-fg-tertiary mb-2">
                Email
              </p>
              <p className="text-[15px] text-geist-fg group-hover:text-[#FF8A4C] transition-colors">
                {contact.email}
              </p>
            </TiltGlowCard>

            <TiltGlowCard href={`tel:${contact.phone}`}>
              <p className="text-[12px] font-medium tracking-wide uppercase text-geist-fg-tertiary mb-2">
                Phone
              </p>
              <p className="text-[15px] text-geist-fg group-hover:text-[#FF8A4C] transition-colors">
                {contact.phone}
              </p>
            </TiltGlowCard>

            <TiltGlowCard
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <p className="text-[12px] font-medium tracking-wide uppercase text-geist-fg-tertiary mb-2">
                LinkedIn
              </p>
              <p className="text-[15px] text-geist-fg group-hover:text-[#FF8A4C] transition-colors">
                /in/mukeshwaran-s
              </p>
            </TiltGlowCard>

            <TiltGlowCard
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <p className="text-[12px] font-medium tracking-wide uppercase text-geist-fg-tertiary mb-2">
                GitHub
              </p>
              <p className="text-[15px] text-geist-fg group-hover:text-[#FF8A4C] transition-colors">
                /Mukeshwaran29
              </p>
            </TiltGlowCard>
          </div>
        </div>
      </div>
    </section>
  );
}
