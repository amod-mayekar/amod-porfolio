import { ArrowRight, Terminal } from 'lucide-react';
import { MARQUEE_TECH } from '../data/portfolio';
import { ProfileShowcase } from './ProfileShowcase';

interface HeroProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

export function Hero({ selectedSkill, onSelectSkill }: HeroProps) {
  return (
    <section className="pt-12 md:pt-20 pb-16 flex flex-col gap-10 reveal-item">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Column: Intro Copy & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          {/* Unboxed Editorial Kicker */}
          <div className="inline-flex items-center gap-2 text-xs font-medium text-light-on-accent-tint dark:text-dark-on-accent-tint">
            <Terminal className="w-4 h-4 text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true" />
            <span>Software &amp; Mobile App Developer</span>
            <span aria-hidden="true">·</span>
            <span>Kolhapur, India</span>
          </div>

          {/* Bold Headline & Tagline */}
          <div className="flex flex-col gap-4 max-w-2xl">
            <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.6px] md:text-[56px] md:leading-[64px] md:tracking-[-1.2px] font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
              Hi, I&#39;m Amod Mayekar.
            </h1>
            <p className="font-headline text-xl md:text-2xl font-semibold tracking-[-0.3px] text-light-primary dark:text-dark-primary text-balance">
              Cross-Platform Mobile Apps — Web Frontends — Enterprise Digitization.
            </p>
            <p className="font-body text-[15px] leading-6 md:text-lg md:leading-7 text-light-on-surface-secondary dark:text-dark-on-surface-secondary max-w-xl text-pretty">
              Building scalable React Native, Expo, and React.js applications from concept to Google Play Store and Apple App Store releases, alongside AI-OCR and enterprise solutions.
            </p>
          </div>

          {/* Two CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-gradient-start to-gradient-end text-light-on-primary font-label text-[15px] font-semibold shadow-sm hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-opacity duration-200 whitespace-nowrap shrink-0"
            >
              <span>See My Work</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border border-light-border dark:border-dark-border font-label text-[15px] font-semibold hover:bg-light-surface-muted dark:hover:bg-dark-surface-muted transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary whitespace-nowrap shrink-0"
            >
              <span>Contact Me</span>
            </a>
          </div>
        </div>

        {/* Right Column: Profile Portrait & Animated Skills Showcase */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <ProfileShowcase
            selectedSkill={selectedSkill}
            onSelectSkill={onSelectSkill}
          />
        </div>
      </div>

      {/* Infinite Smooth-Scrolling Tech-Stack Marquee */}
      <div className="w-full pt-6 overflow-hidden marquee-wrapper" aria-label="Core technologies marquee">
        <div className="relative w-full overflow-hidden py-3 border-y border-light-border dark:border-dark-border">
          <div className="marquee-track flex items-center gap-6">
            {MARQUEE_TECH.map((tech) => (
              <span
                key={`set1-${tech}`}
                className="inline-flex items-center gap-6 font-label text-[13px] font-medium text-light-on-surface-secondary dark:text-dark-on-surface-secondary whitespace-nowrap shrink-0"
              >
                <span>{tech}</span>
                <span aria-hidden="true" className="text-light-border dark:text-dark-border">
                  ·
                </span>
              </span>
            ))}
            {MARQUEE_TECH.map((tech) => (
              <span
                key={`set2-${tech}`}
                aria-hidden="true"
                className="inline-flex items-center gap-6 font-label text-[13px] font-medium text-light-on-surface-secondary dark:text-dark-on-surface-secondary whitespace-nowrap shrink-0"
              >
                <span>{tech}</span>
                <span aria-hidden="true" className="text-light-border dark:text-dark-border">
                  ·
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
