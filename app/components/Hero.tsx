import dynamic from 'next/dynamic';
import { hero, profile } from '@/data/profile';

const SeismicHero3D = dynamic(
  () => import('./SeismicHero3D').then((mod) => mod.SeismicHero3D),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[320px] sm:h-[380px] lg:h-[440px] flex items-center justify-center">
        <div className="w-56 h-56 rounded-full border border-[#FE5000]/30 animate-pulse" />
      </div>
    ),
  }
);

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Ambient White Top-Center Spotlight & Seismic Orange Right Under-Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-ambient-white" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-ambient-orange" />

      <div className="section-container section-spacing pt-20 md:pt-28 lg:pt-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Exact Text & CTAs */}
          <div className="lg:col-span-7">
            <p className="text-[13px] font-medium tracking-wide uppercase text-geist-fg-tertiary mb-6">
              {hero.greeting}
            </p>
            <h1 className="heading-1 mb-6 text-geist-fg">
              {profile.name}
              <span className="block bg-gradient-to-r from-[#FE5000] to-[#FF8A4C] bg-clip-text text-transparent mt-2">
                {hero.highlight}
              </span>
            </h1>
            <p className="text-[17px] md:text-lg leading-relaxed text-geist-fg-secondary max-w-[600px] mb-10">
              {hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={hero.cta.primary.href}
                className="inline-flex items-center h-11 px-5 text-[14px] font-medium bg-[#FE5000] text-white rounded-geist shadow-[0_0_28px_rgba(254,80,0,0.45)] hover:bg-[#FF6E2D] hover:shadow-[0_0_34px_rgba(254,80,0,0.65)] transition-all duration-150"
              >
                {hero.cta.primary.label}
              </a>
              <a
                href={hero.cta.secondary.href}
                className="inline-flex items-center h-11 px-5 text-[14px] font-medium border border-geist-border-hover bg-geist-bg-secondary/60 backdrop-blur-md rounded-geist text-geist-fg hover:border-geist-fg/40 hover:shadow-[0_0_24px_rgba(255,255,255,0.22)] transition-all duration-150"
              >
                {hero.cta.secondary.label}
              </a>
            </div>
          </div>

          {/* Right Column: Interactive 3D Frosted Glass Deck */}
          <div className="lg:col-span-5">
            <SeismicHero3D />
          </div>
        </div>
      </div>
    </section>
  );
}
