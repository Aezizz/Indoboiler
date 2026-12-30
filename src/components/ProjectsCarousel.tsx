import { useState } from 'react';
import { Briefcase, MapPin } from 'lucide-react';
import type { ProjectItem } from '../types/company';
import { SafeImage } from './SafeImage';

export interface ProjectsCarouselProps {
  projects: ProjectItem[];
}

const SECTORS = ['All', 'Oil & Gas', 'FMCG', 'Marine', 'Power Plant'] as const;
type SectorFilter = (typeof SECTORS)[number];

export function ProjectsCarousel({ projects }: ProjectsCarouselProps) {
  const [selectedSector, setSelectedSector] = useState<SectorFilter>('All');

  const filteredProjects =
    selectedSector === 'All'
      ? projects
      : projects.filter((project) => project.sector === selectedSector);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-5 border-t border-slate-border"
    >
      <div className="flex items-center gap-2 mb-3">
        <Briefcase className="w-4 h-4 text-safety-500" aria-hidden="true" />
        <h2 id="projects-heading" className="text-lg font-bold text-navy-900">
          Selected B2B Projects
        </h2>
      </div>

      <div
        role="tablist"
        aria-label="Filter projects by sector"
        className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-3 no-scrollbar"
      >
        {SECTORS.map((sector) => {
          const active = selectedSector === sector;
          return (
            <button
              key={sector}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedSector(sector)}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold border transition-colors ${
                active
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'bg-white text-slate-700 border-slate-border hover:border-navy-800'
              }`}
            >
              {sector}
            </button>
          );
        })}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="rounded-lg bg-white border border-slate-border p-4 text-center">
          <p className="text-xs text-slate-muted">
            No case studies listed for {selectedSector} yet.
          </p>
        </div>
      ) : (
        <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory no-scrollbar">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="w-[290px] shrink-0 snap-start rounded-lg bg-white border border-slate-border overflow-hidden flex flex-col"
            >
              <div className="h-32 w-full overflow-hidden border-b border-slate-border">
                <SafeImage
                  src={project.imagePath}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  placeholderLabel={project.sector}
                />
              </div>
              <div className="p-3.5 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-safety-600">
                      {project.sector}
                    </span>
                    <span className="text-[11px] font-medium text-slate-muted">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-navy-900 leading-snug mb-1">
                    {project.title}
                  </h3>
                  {project.summary && (
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {project.summary}
                    </p>
                  )}
                </div>

                <div className="pt-2 border-t border-slate-border/70 flex items-center gap-1.5 text-[11px] text-slate-muted">
                  <MapPin className="w-3.5 h-3.5 text-safety-500 shrink-0" aria-hidden="true" />
                  <span className="truncate">{project.location}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
