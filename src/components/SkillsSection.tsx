import { SKILL_GROUPS } from '../data/portfolio';

interface SkillsSectionProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

export function SkillsSection({ selectedSkill, onSelectSkill }: SkillsSectionProps) {
  const handleToggleSkill = (skill: string) => {
    const nextSkill = selectedSkill === skill ? null : skill;
    onSelectSkill(nextSkill);
    if (nextSkill) {
      const projectsEl = document.getElementById('projects');
      projectsEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="skills"
      className="py-16 md:py-24 border-t border-light-border dark:border-dark-border flex flex-col gap-8 reveal-item"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h2 className="font-headline text-[28px] leading-9 md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.4px] md:tracking-[-0.6px] text-light-on-surface dark:text-dark-on-surface text-balance">
            Core Tech Stack
          </h2>
          <p className="font-body text-[15px] leading-6 text-light-on-surface-secondary dark:text-dark-on-surface-secondary text-pretty">
            Technologies and release tooling I use daily to build and ship cross-platform apps and enterprise platforms. Select any technology to filter matching projects.
          </p>
        </div>

        {selectedSkill && (
          <button
            type="button"
            onClick={() => onSelectSkill(null)}
            className="self-start sm:self-auto px-3 py-1.5 rounded-lg text-xs font-medium bg-light-surface-muted dark:bg-dark-surface-muted text-light-on-surface dark:text-dark-on-surface border border-light-border dark:border-dark-border hover:border-light-primary dark:hover:border-dark-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Clear filter: {selectedSkill}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.id}
            className={`p-6 rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border border-light-border dark:border-dark-border flex flex-col gap-4 ${
              group.spanWide ? 'md:col-span-2 lg:col-span-1' : ''
            }`}
          >
            <h3 className="font-title text-base font-semibold text-light-on-surface dark:text-dark-on-surface">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => {
                const isActive = selectedSkill === skill;
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => handleToggleSkill(skill)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center px-3.5 py-1.5 rounded-lg font-label text-[13px] font-medium border transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                      isActive
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                        : 'bg-light-surface-muted dark:bg-dark-surface-muted text-light-on-surface dark:text-dark-on-surface border-light-border dark:border-dark-border hover:border-light-primary dark:hover:border-dark-primary'
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
