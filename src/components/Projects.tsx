import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Maximize2 } from 'lucide-react';
import {
  GRAPHIC_DESIGN_PROJECTS,
  SITE_CONFIG,
  WEB_DEVELOPMENT_PROJECTS,
  type ProjectItem,
} from '../data/portfolioData';
import { ProjectThumbnail } from './ProjectThumbnails';
import { Modal } from './Modal';
import { ScrollReveal } from './ScrollReveal';
import { HelperPropsTray } from './little-birds/HelperProps';

function ProjectCard({
  project,
  index,
  onInspect,
}: {
  project: ProjectItem;
  index: number;
  onInspect: (project: ProjectItem) => void;
}) {
  return (
    <ScrollReveal variant="image" delay={index * 90} className="h-full">
      <article className="group h-full flex flex-col bg-white border border-[#E2E8F0] rounded-xl overflow-hidden transition-all duration-300 ease-out hover:border-[#94A3B8] hover:-translate-y-1 hover:shadow-[0_20px_40px_-24px_rgba(17,24,39,0.22)]">
        {/* 16:9 Thumbnail Frame with smooth zoom & inspect veil */}
        <button
          type="button"
          onClick={() => onInspect(project)}
          data-cursor="project"
          data-cursor-label="View"
          aria-label={`Inspect ${project.title} project details`}
          className="relative w-full aspect-video overflow-hidden bg-[#F1F5F9] border-b border-[#E2E8F0] text-left cursor-pointer focus-visible:outline-offset-[-2px]"
        >
          <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
            <ProjectThumbnail id={project.id} />
          </div>
          <span className="sr-only">{project.altText}</span>

          {/* Subtle premium hover overlay veil */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#111827]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-3 left-4 font-mono text-[11px] text-white opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
          >
            Inspect preview →
          </span>
          <span
            aria-hidden="true"
            className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#111827]/80 text-white backdrop-blur-[2px] opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </button>

        {/* Card Body */}
        <div className="p-6 flex flex-col flex-1 justify-between gap-5">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 font-mono text-[11px] text-[#64748B]">
              <span>{project.category}</span>
              <span className="tabular-nums opacity-70">0{index + 1}</span>
            </div>

            <h4 className="text-xl font-bold text-[#111827] leading-snug transition-colors duration-200 group-hover:text-[#2563EB]">
              {project.title}
            </h4>

            <p className="text-sm leading-relaxed text-[#475569]">
              {project.description}
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-[#F1F5F9]">
            {/* Unboxed clean metadata separators */}
            <p className="font-mono text-xs text-[#64748B]">
              {project.technologies.join(' · ')}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <a
                href={project.primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#111827] transition-colors duration-200"
              >
                {project.primaryLabel}
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <div className="flex items-center gap-4 text-xs">
                <button
                  type="button"
                  onClick={() => onInspect(project)}
                  className="font-medium text-[#64748B] hover:text-[#111827] transition-colors cursor-pointer"
                >
                  Details
                </button>
                {project.discipline === 'web' && (
                  <span className="font-mono text-[11px] text-[#94A3B8]">
                    {project.repoUrl.startsWith('http') ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#475569] hover:text-[#111827] underline underline-offset-4"
                      >
                        GitHub
                      </a>
                    ) : (
                      'Repo: Editable'
                    )}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-white border-b border-[#E2E8F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs text-[#64748B]">06 · Featured Projects</p>
            <h2
              id="projects-heading"
              className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111827]"
            >
              Selected Works
            </h2>
            <p className="text-[15px] leading-relaxed text-[#64748B]">
              A collection of creative experiments, design explorations, and digital projects
              developed through continuous learning and practical exploration.
            </p>
          </div>
          <div className="pt-2 lg:pb-1">
            <HelperPropsTray cluster="projects" />
          </div>
        </ScrollReveal>

        {/* Category A: Graphic Design Portfolio */}
        <div className="space-y-8 mb-20">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
            <div>
              <p className="font-mono text-xs text-[#0D9488]">Category A</p>
              <h3 className="text-2xl font-bold text-[#111827] mt-1">
                Graphic Design Portfolio
              </h3>
            </div>
            <a
              href={SITE_CONFIG.socials.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-[#2563EB] transition-colors whitespace-nowrap"
            >
              Explore More on Behance
              <ExternalLink
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {GRAPHIC_DESIGN_PROJECTS.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onInspect={setSelectedProject}
              />
            ))}
          </div>
        </div>

        {/* Category B: Web Development Portfolio */}
        <div className="space-y-8">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
            <div>
              <p className="font-mono text-xs text-[#2563EB]">Category B</p>
              <h3 className="text-2xl font-bold text-[#111827] mt-1">
                Web Development Portfolio
              </h3>
            </div>
            <a
              href={SITE_CONFIG.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] hover:text-[#2563EB] transition-colors whitespace-nowrap"
            >
              View More on GitHub
              <ExternalLink
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {WEB_DEVELOPMENT_PROJECTS.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onInspect={setSelectedProject}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Project Lightbox Detail Modal */}
      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title ?? ''}
        subtitle={
          selectedProject
            ? `${selectedProject.discipline === 'design' ? 'Graphic Design' : 'Web Development'} · ${selectedProject.category}`
            : undefined
        }
        maxWidthClass="max-w-3xl"
      >
        {selectedProject && (
          <div className="space-y-6">
            <div className="aspect-video w-full rounded-lg overflow-hidden border border-[#E2E8F0]">
              <ProjectThumbnail id={selectedProject.id} />
            </div>

            <p className="text-[15px] leading-relaxed text-[#334155]">
              {selectedProject.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#E2E8F0]">
              <div>
                <p className="font-mono text-xs text-[#64748B] mb-2">
                  {selectedProject.discipline === 'design'
                    ? 'Focus Areas'
                    : 'Verified Technologies'}
                </p>
                <p className="text-sm font-medium text-[#111827]">
                  {selectedProject.technologies.join(' · ')}
                </p>
              </div>
              <div>
                <p className="font-mono text-xs text-[#64748B] mb-2">Color System</p>
                <div className="flex flex-wrap items-center gap-3">
                  {selectedProject.palette.map((hex) => (
                    <span
                      key={hex}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#475569]"
                    >
                      <span
                        className="w-3.5 h-3.5 rounded border border-black/15"
                        style={{ backgroundColor: hex }}
                        aria-hidden="true"
                      />
                      {hex}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-1">
              <p className="font-mono text-[11px] font-medium text-[#111827]">
                Inspection &amp; Preview Note
              </p>
              <p className="text-xs leading-relaxed text-[#64748B]">
                {selectedProject.inspectionNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              {selectedProject.discipline === 'web' && (
                <p className="font-mono text-xs text-[#64748B]">
                  Repository: {selectedProject.repoUrl}
                </p>
              )}
              <a
                href={selectedProject.primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#111827] text-white text-sm font-semibold hover:bg-[#2563EB] transition-colors"
              >
                {selectedProject.primaryLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
