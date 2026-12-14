import { ArrowRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

export type ProjectCategoryFilter = 'All' | ProjectItem['category'];

const CATEGORY_TABS: ProjectCategoryFilter[] = [
  'All',
  'Mobile',
  'AI & Enterprise',
  'Real-Time & Tooling',
];

interface ProjectsSectionProps {
  selectedCategory: ProjectCategoryFilter;
  onSelectCategory: (category: ProjectCategoryFilter) => void;
  selectedSkill: string | null;
  onClearSkill: () => void;
  onOpenProject: (project: ProjectItem) => void;
}

export function ProjectsSection({
  selectedCategory,
  onSelectCategory,
  selectedSkill,
  onClearSkill,
  onOpenProject,
}: ProjectsSectionProps) {
  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory =
      selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSkill =
      !selectedSkill || project.relatedSkills.includes(selectedSkill);
    return matchesCategory && matchesSkill;
  });

  return (
    <section
      id="projects"
      className="py-16 md:py-24 border-t border-light-border dark:border-dark-border flex flex-col gap-8 reveal-item"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h2 className="font-headline text-[28px] leading-9 md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.4px] md:tracking-[-0.6px] text-light-on-surface dark:text-dark-on-surface text-balance">
            Selected Projects
          </h2>
          <p className="font-body text-[15px] leading-6 text-light-on-surface-secondary dark:text-dark-on-surface-secondary text-pretty">
            Production mobile applications, AI-OCR digitization pipelines, real-time communication systems, and developer tooling.
          </p>
        </div>

        {/* Interactive Category Segmented Filter */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-light-surface-muted dark:bg-dark-surface-muted border border-light-border dark:border-dark-border self-start lg:self-auto"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = selectedCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onSelectCategory(tab)}
                aria-pressed={isActive}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                  isActive
                    ? 'bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface shadow-xs'
                    : 'text-light-on-surface-secondary dark:text-dark-on-surface-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {selectedSkill && (
        <div className="flex items-center justify-between gap-4 px-4 py-3 rounded-xl bg-light-accent-tint dark:bg-dark-accent-tint border border-light-border dark:border-dark-border">
          <p className="text-sm font-medium text-light-on-accent-tint dark:text-dark-on-accent-tint">
            Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'} using{' '}
            <span className="font-semibold">{selectedSkill}</span>
          </p>
          <button
            type="button"
            onClick={onClearSkill}
            className="text-xs font-semibold text-light-primary dark:text-dark-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Show all
          </button>
        </div>
      )}

      {filteredProjects.length === 0 ? (
        <div className="p-8 rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border border-light-border dark:border-dark-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-body text-[15px] text-light-on-surface-secondary dark:text-dark-on-surface-secondary">
            No projects match the combined filter ({selectedCategory} · {selectedSkill}).
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('All');
              onClearSkill();
            }}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onOpenProject(project)}
              className="project-card group text-left h-full p-6 rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border border-light-border dark:border-dark-border shadow-sm hover:-translate-y-1 hover:border-light-primary dark:hover:border-dark-primary transition-all duration-200 flex flex-col justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
            >
              <div className="flex flex-col gap-3">
                <span className="font-label text-xs font-medium text-light-primary dark:text-dark-primary">
                  {project.category}
                </span>
                <h3 className="font-title text-xl font-semibold tracking-[-0.2px] text-light-on-surface-card dark:text-dark-on-surface-card text-balance">
                  {project.title}
                </h3>
                <p className="font-body text-[15px] leading-6 text-light-on-surface-secondary dark:text-dark-on-surface-secondary text-pretty">
                  {project.summary}
                </p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 text-xs font-medium text-light-on-surface-secondary dark:text-dark-on-surface-secondary">
                  {project.tags.map((tag, idx) => (
                    <span key={tag} className="inline-flex items-center gap-2">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1.5 font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary pt-1">
                <span>View Details</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
