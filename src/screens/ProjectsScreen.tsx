import {
  ArrowRight,
  Eye,
  Hand,
  PencilSimple,
  Plus,
  Trash,
} from '@phosphor-icons/react'
import { sampleProjects } from '../data/sampleContent'
import type { CreatedProject } from '../App'
import { getTranslations, type Language } from '../i18n/language'
import './ProjectsScreen.css'
import { useState } from 'react'
type ProjectsScreenProps = {
  onTryPlacement: () => void
  onCreateNewDesign: () => void
  onEditProject: (project: CreatedProject) => void
  onDeleteProject: (project: CreatedProject) => void
  onViewProject: (project: CreatedProject) => void
  createdProjects: CreatedProject[]
  language: Language
}

const styleNames: Record<string, string> = {
  'warm-japandi': 'Warm Japandi',
  'modern-minimalist': 'Modern Minimalist',
  'mid-century-modern': 'Mid-Century Modern',
  'organic-bohemian': 'Organic Bohemian',
}

const roomImages: Record<string, string> = {
  Bedroom: '/images/inspired/japandi-bedroom-1.png',
  'Living Room': '/images/rooms/living-room.png',
  Kitchen: '/images/rooms/kitchen.png',
  'Dining Room': '/images/rooms/dining-room.png',
  Office: '/images/rooms/office.png',
}

export function ProjectsScreen({
  onTryPlacement,
  onCreateNewDesign,
  onEditProject,
  onDeleteProject,
  onViewProject,
  createdProjects,
  language,
}: ProjectsScreenProps) {
  const t = getTranslations(language).projects
  const [loadedSampleImages, setLoadedSampleImages] = useState<Set<string>>(
    new Set(),
  )
  const handleDeleteProject = (project: CreatedProject) => {
    const message = t.deleteConfirm.replace('{name}', project.name)
    const confirmed = window.confirm(message)

    if (confirmed) {
      onDeleteProject(project)
    }
  }

  return (
    <section
      className="screen-page projects-screen"
      aria-labelledby="projects-title"
    >
      <header className="screen-intro screen-intro--action">
        <div>
          <p className="screen-eyebrow">{t.eyebrow}</p>

          <h1 id="projects-title" className="projects-title-animated">
            {t.title}
          </h1>

          <p>{t.description}</p>
        </div>

        <button
          className="header-action"
          type="button"
          aria-label={t.createDesign}
          onClick={onCreateNewDesign}
        >
          <Plus size={26} weight="regular" />
        </button>
      </header>

      <p className="sample-note" role="note">
        {createdProjects.length > 0 ? t.savedNotice : t.emptyNotice}
      </p>

      <button
        className="gesture-placement-entry"
        type="button"
        onClick={onTryPlacement}
      >
        <Hand size={20} weight="regular" aria-hidden="true" />
        {t.gesturePlacement}
        <ArrowRight size={18} weight="bold" aria-hidden="true" />
      </button>

      <div className="projects-list">
        {createdProjects.map((project) => (
          <article className="large-project-card" key={project.id}>
            <div className="large-project-card__image">
              <img
                src={roomImages[project.roomType] ?? roomImages.Bedroom}
                alt=""
              />
              <span>
                {project.roomType} · {t.newDesign}
              </span>
            </div>

            <div className="large-project-card__body">
              <div className="large-project-card__details">
                <h2>{project.name}</h2>

                <p>
                  {project.length} × {project.width} × {project.height} m
                </p>

                <p>
                  {project.styles
                    .map((style) => styleNames[style] ?? style)
                    .join(' · ')}
                </p>

                <p>
                  {project.furnitureIds.length}{' '}
                  {project.furnitureIds.length === 1
                    ? t.furnitureItem
                    : t.furnitureItems}
                </p>
              </div>

              <div className="large-project-card__actions">
                <button
                  type="button"
                  className="project-open-button"
                  aria-label={`${t.viewDetails}: ${project.name}`}
                  title={t.viewDetails}
                  onClick={() => onViewProject(project)}
                >
                  <Eye size={20} weight="regular" />
                </button>

                <button
                  type="button"
                  className="project-edit-button"
                  aria-label={`${t.editProject}: ${project.name}`}
                  title={t.editProject}
                  onClick={() => onEditProject(project)}
                >
                  <PencilSimple size={20} weight="regular" />
                </button>

                <button
                  type="button"
                  className="project-delete-button"
                  aria-label={`${t.deleteProject}: ${project.name}`}
                  title={t.deleteProject}
                  onClick={() => handleDeleteProject(project)}
                >
                  <Trash size={20} weight="regular" />
                </button>

                <button
                  type="button"
                  className="project-open-button"
                  aria-label={`${t.tryPlacement}: ${project.name}`}
                  title={t.tryPlacement}
                  onClick={onTryPlacement}
                >
                  <ArrowRight size={21} weight="bold" />
                </button>
              </div>
            </div>
          </article>
        ))}

        {sampleProjects.map((project, index) => {
          const sampleKey = `sample-${project.name}`
          const isLoaded = loadedSampleImages.has(sampleKey)

          return (
            <article
              className={`large-project-card large-project-card--sample spotlight-card ${isLoaded ? 'project-card--loaded' : 'project-card--loading'
                }`}
              key={sampleKey}
              style={{ '--spotlight-index': index } as React.CSSProperties}
            >
              <div className="large-project-card__image">
                <img
                  src={project.image}
                  alt=""
                  onLoad={() => {
                    setLoadedSampleImages((previous) => {
                      const next = new Set(previous)
                      next.add(sampleKey)
                      return next
                    })
                  }}
                  onError={() => {
                    setLoadedSampleImages((previous) => {
                      const next = new Set(previous)
                      next.add(sampleKey)
                      return next
                    })
                  }}
                />
                <span>{t.sample}</span>
              </div>

              <div className="large-project-card__body">
                <div className="large-project-card__details">
                  <h2>{project.name}</h2>
                  <p>{project.detail}</p>
                </div>

                <button
                  type="button"
                  className="project-open-button"
                  aria-label={`${t.tryPlacement}: ${project.name}`}
                  title={t.tryPlacement}
                  onClick={onTryPlacement}
                >
                  <ArrowRight size={21} weight="bold" />
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}