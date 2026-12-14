import { useState } from 'react';
import amodPic from '../assets/images/amod_pic.jpg';

interface OrbitSkill {
  label: string;
  skillFilter: string;
  ring: 'inner' | 'outer';
  angleDeg: number;
}

const SHOWCASE_SKILLS: OrbitSkill[] = [
  {
    label: 'React Native',
    skillFilter: 'React Native',
    ring: 'inner',
    angleDeg: 330,
  },
  {
    label: 'Expo',
    skillFilter: 'Expo',
    ring: 'inner',
    angleDeg: 95,
  },
  {
    label: 'TypeScript',
    skillFilter: 'TypeScript',
    ring: 'inner',
    angleDeg: 215,
  },
  {
    label: 'React.js',
    skillFilter: 'React.js',
    ring: 'outer',
    angleDeg: 25,
  },
  {
    label: 'FastAPI',
    skillFilter: 'FastAPI',
    ring: 'outer',
    angleDeg: 148,
  },
  {
    label: 'PaddleOCR',
    skillFilter: 'PaddleOCR',
    ring: 'outer',
    angleDeg: 270,
  },
];

interface ProfileShowcaseProps {
  selectedSkill: string | null;
  onSelectSkill: (skill: string | null) => void;
}

export function ProfileShowcase({ selectedSkill, onSelectSkill }: ProfileShowcaseProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const handleSkillClick = (skillFilter: string) => {
    const nextSkill = selectedSkill === skillFilter ? null : skillFilter;
    onSelectSkill(nextSkill);
    if (nextSkill) {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const innerSkills = SHOWCASE_SKILLS.filter((s) => s.ring === 'inner');
  const outerSkills = SHOWCASE_SKILLS.filter((s) => s.ring === 'outer');

  const renderOrbitRing = (
    skills: OrbitSkill[],
    ringClass: string,
    counterClass: string,
    insetClass: string,
  ) => (
    <div className={`${ringClass} absolute ${insetClass} pointer-events-none`}>
      {skills.map((skill) => {
        const rad = (skill.angleDeg * Math.PI) / 180;
        const leftPct = 50 + 50 * Math.cos(rad);
        const topPct = 50 + 50 * Math.sin(rad);
        const isSelected = selectedSkill === skill.skillFilter;
        return (
          <div
            key={skill.label}
            style={{ left: `${leftPct}%`, top: `${topPct}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
          >
            <div className={counterClass}>
              <button
                type="button"
                onClick={() => handleSkillClick(skill.skillFilter)}
                title={`Filter projects by ${skill.label}`}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border shadow-xs transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                  isSelected
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                    : 'bg-light-surface-card/95 dark:bg-dark-surface-card/95 text-light-on-surface dark:text-dark-on-surface border-light-border dark:border-dark-border hover:border-light-primary dark:hover:border-dark-primary'
                }`}
              >
                {skill.label}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="flex flex-col items-center w-full">
      {/* Interactive Orbit Stage */}
      <div className="orbit-stage relative w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] flex items-center justify-center select-none">
        {/* Subtle Decorative Guide Rings */}
        <div
          aria-hidden="true"
          className="absolute inset-4 rounded-full border border-dashed border-light-border dark:border-dark-border opacity-80 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-[56px] sm:inset-[66px] rounded-full border border-light-border/90 dark:border-dark-border/90 pointer-events-none"
        />

        {/* Dual Counter-Rotating Orbit Rings */}
        {renderOrbitRing(innerSkills, 'orbit-ring-cw', 'orbit-counter-cw', 'inset-[54px] sm:inset-[62px]')}
        {renderOrbitRing(outerSkills, 'orbit-ring-ccw', 'orbit-counter-ccw', 'inset-3 sm:inset-4')}

        {/* Central Portrait Frame with Animated Accent Halo */}
        <div className="relative z-10 w-40 h-40 sm:w-44 sm:h-44 rounded-full p-[3px] flex items-center justify-center">
          {/* Rotating Conic Halo Ring */}
          <div
            aria-hidden="true"
            className="profile-halo-spin absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#2563EB_0deg,#4F46E5_110deg,transparent_180deg,#818CF8_290deg,#2563EB_360deg)] opacity-85"
          />

          {/* Inner Portrait Surface */}
          <div className="relative w-full h-full rounded-full overflow-hidden bg-light-surface-card dark:bg-dark-surface-card border-4 border-light-surface dark:border-dark-surface shadow-md">
            {!imgFailed ? (
              <img
                src={amodPic}
                alt="Amod Mayekar portrait"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-light-accent-tint to-light-surface-muted dark:from-dark-accent-tint dark:to-dark-surface-muted text-light-primary dark:text-dark-primary">
                <span className="font-display text-3xl font-bold tracking-tight">AM</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
