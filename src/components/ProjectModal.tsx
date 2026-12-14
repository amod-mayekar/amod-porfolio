import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const handleDiscussClick = () => {
    onClose();
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-light-on-surface/40 dark:bg-dark-surface/75 backdrop-blur-sm"
      />
      <div className="relative z-10 w-full max-w-lg p-6 md:p-8 rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border border-light-border dark:border-dark-border shadow-xl flex flex-col gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label text-xs font-medium text-light-primary dark:text-dark-primary">
              {project.category}
            </span>
            <h3
              id="modal-project-title"
              className="font-title text-xl font-semibold text-light-on-surface dark:text-dark-on-surface text-balance"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-light-surface-muted dark:bg-dark-surface-muted text-light-on-surface dark:text-dark-on-surface border border-light-border dark:border-dark-border hover:border-light-primary dark:hover:border-dark-primary transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="font-body text-[15px] leading-6 text-light-on-surface-secondary dark:text-dark-on-surface-secondary text-pretty">
          {project.summary}
        </p>

        <div className="flex flex-col gap-2.5 pt-1">
          {project.highlights.map((point) => (
            <div
              key={point}
              className="flex items-start gap-2.5 font-body text-sm leading-5 text-light-on-surface dark:text-dark-on-surface"
            >
              <CheckCircle2
                className="w-4 h-4 text-light-primary dark:text-dark-primary mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <span>{point}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-2 border-t border-light-border dark:border-dark-border text-xs font-medium text-light-on-surface-secondary dark:text-dark-on-surface-secondary">
          {project.tags.map((tag, idx) => (
            <span key={tag} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">·</span>}
              <span>{tag}</span>
            </span>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={handleDiscussClick}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-gradient-start to-gradient-end text-light-on-primary text-xs font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Discuss a Similar Project</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
