import { Network, ScanText, Smartphone } from 'lucide-react';
import { EXPERTISE_ITEMS, type ExpertiseItem } from '../data/portfolio';

function ExpertiseIcon({ icon }: { icon: ExpertiseItem['icon'] }) {
  if (icon === 'smartphone') {
    return <Smartphone className="w-5 h-5" aria-hidden="true" />;
  }
  if (icon === 'scanner') {
    return <ScanText className="w-5 h-5" aria-hidden="true" />;
  }
  return <Network className="w-5 h-5" aria-hidden="true" />;
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 md:py-24 border-t border-light-border dark:border-dark-border flex flex-col gap-8 reveal-item"
    >
      <div className="flex flex-col gap-2 max-w-2xl">
        <h2 className="font-headline text-[28px] leading-9 md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.4px] md:tracking-[-0.6px] text-light-on-surface dark:text-dark-on-surface text-balance">
          About &amp; Expertise
        </h2>
        <p className="font-body text-[15px] leading-6 text-light-on-surface-secondary dark:text-dark-on-surface-secondary text-pretty">
          Focused on shipping reliable production software across mobile, web, and intelligent document automation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {EXPERTISE_ITEMS.map((item) => (
          <article
            key={item.id}
            className="h-full p-6 rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border border-light-border dark:border-dark-border shadow-sm flex flex-col gap-4 transition-colors duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-light-accent-tint dark:bg-dark-accent-tint text-light-on-accent-tint dark:text-dark-on-accent-tint flex items-center justify-center shrink-0">
              <ExpertiseIcon icon={item.icon} />
            </div>
            <h3 className="font-title text-xl font-semibold tracking-[-0.2px] text-light-on-surface-card dark:text-dark-on-surface-card">
              {item.title}
            </h3>
            <p className="font-body text-[15px] leading-6 text-light-on-surface-secondary dark:text-dark-on-surface-secondary text-pretty">
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
