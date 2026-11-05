import { ArrowLeft, Package, Trash } from '@phosphor-icons/react'
import type { CreatedProject } from '../App'
import { furnitureCatalog } from '../data/furnitureCatalog'
import './ProjectDetailsScreen.css'

type ProjectDetailsScreenProps = {
  project: CreatedProject
  onBack: () => void
  onRemoveFurniture: (productId: string) => void
}

export function ProjectDetailsScreen({
  project,
  onBack,
  onRemoveFurniture,
}: ProjectDetailsScreenProps) {
  const savedFurniture = project.furnitureIds
    .map((id) => furnitureCatalog.find((item) => item.id === id))
    .filter((item) => item !== undefined)

  function handleRemoveFurniture(productId: string, productName: string) {
    const confirmed = window.confirm(
      `Remove "${productName}" from "${project.name}"?`,
    )

    if (confirmed) {
      onRemoveFurniture(productId)
    }
  }

  return (
    <section
      className="screen-page project-details-screen"
      aria-labelledby="project-details-title"
    >
      <button
        className="project-details-back"
        type="button"
        onClick={onBack}
      >
        <ArrowLeft size={19} />
        <span>Back to Projects</span>
      </button>

      <header className="project-details-header">
        <p className="screen-eyebrow">Your space</p>
        <h1 id="project-details-title">{project.name}</h1>
        <p className="project-details-subtitle">
          {project.roomType} · {project.styles.join(' · ') || 'No style selected'}
        </p>
      </header>

      <section className="project-details-info-grid" aria-label="Project information">
        <div className="project-details-info-card">
          <span>Room type</span>
          <strong>{project.roomType}</strong>
        </div>

        <div className="project-details-info-card">
          <span>Dimensions</span>
          <strong>
            {project.length} × {project.width} × {project.height} m
          </strong>
        </div>

        <div className="project-details-info-card">
          <span>Furniture items</span>
          <strong>{savedFurniture.length}</strong>
        </div>
      </section>

      <section
        className="project-details-furniture-section"
        aria-labelledby="project-furniture-title"
      >
        <div className="project-details-section-heading">
          <div>
            <p className="screen-eyebrow">Collected for this space</p>
            <h2 id="project-furniture-title">Your furniture</h2>
          </div>

          <span className="project-details-count">
            {savedFurniture.length}{' '}
            {savedFurniture.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        {savedFurniture.length > 0 ? (
          <div className="project-details-furniture-grid">
            {savedFurniture.map((product) => (
              <article
                className="project-details-furniture-card"
                key={product.id}
              >
                <div className="project-details-furniture-image">
                  <img src={product.image} alt={product.name} />
                </div>

                <div className="project-details-furniture-body">
                  <p className="project-details-furniture-category">
                    {product.category}
                  </p>

                  <h3>{product.name}</h3>

                  <p className="project-details-furniture-price">
                    RM {product.price.toLocaleString('en-MY')}
                  </p>

                  <p className="project-details-furniture-material">
                    {product.material}
                  </p>

                  <button
                    className="project-details-remove-button"
                    type="button"
                    onClick={() =>
                      handleRemoveFurniture(product.id, product.name)
                    }
                  >
                    <Trash size={17} />
                    <span>Remove from project</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="project-details-empty">
            <span className="project-details-empty-icon">
              <Package size={30} />
            </span>

            <h3>No furniture added yet</h3>

            <p>
              Explore the furniture catalogue and add pieces to
              start building your collection for this room.
            </p>
          </div>
        )}
      </section>
    </section>
  )
}