import { ArrowLeft, ArrowRight, FolderPlus } from '@phosphor-icons/react'
import type { CreatedProject } from '../App'
import './SelectProjectScreen.css'

type SelectProjectScreenProps = {
  projects: CreatedProject[]
  productName: string
  onBack: () => void
  onSelectProject: (project: CreatedProject) => void
  onCreateProject: () => void
}

export function SelectProjectScreen({
  projects,
  productName,
  onBack,
  onSelectProject,
  onCreateProject,
}: SelectProjectScreenProps) {
  return (
    <section className="screen-page select-project-screen">
      <button
        className="select-project-back"
        type="button"
        onClick={onBack}
      >
        <ArrowLeft size={19} />
        <span>Back to product</span>
      </button>

      <header className="select-project-header">
        <p className="screen-eyebrow">Make it yours</p>
        <h1>Add to a project</h1>
        <p>
          Choose a project for <strong>{productName}</strong>.
        </p>
      </header>

      {projects.length > 0 ? (
        <div className="select-project-list">
          {projects.map((project) => (
            <button
              className="select-project-card"
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
            >
              <span className="select-project-icon">
                <FolderPlus size={24} />
              </span>

              <span className="select-project-card-content">
                <strong>{project.name}</strong>
                <span>
                  {project.roomType} · {project.styles.join(', ')}
                </span>
                <span>
                  {project.furnitureIds.length}{' '}
                  {project.furnitureIds.length === 1
                    ? 'furniture item'
                    : 'furniture items'}
                </span>
              </span>

              <ArrowRight
                className="select-project-card-arrow"
                size={20}
              />
            </button>
          ))}
        </div>
      ) : (
        <div className="select-project-empty">
          <span className="select-project-empty-icon">
            <FolderPlus size={30} />
          </span>
          <h2>No projects yet</h2>
          <p>
            Create a design project first, then you can add
            furniture to it.
          </p>
        </div>
      )}

      <button
        className="select-project-create-button"
        type="button"
        onClick={onCreateProject}
      >
        <FolderPlus size={19} />
        <span>Create a new project</span>
      </button>
    </section>
  )
}