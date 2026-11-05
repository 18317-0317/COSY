
import { useState } from 'react'
import {
  ArrowLeft,
  Check,
  Heart,
  Plus,
  Minus,
} from '@phosphor-icons/react'
import {
  furnitureCatalog,
  type CatalogProduct,
} from '../data/furnitureCatalog'
import './ProductDetailsScreen.css'

type ProductDetailsScreenProps = {
  productName: string
  onBack: () => void
  onAddToProject: (product: CatalogProduct) => void
  onSelectSimilar: (productName: string) => void
}

export function ProductDetailsScreen({
  productName,
  onBack,
  onAddToProject,
  onSelectSimilar,
}: ProductDetailsScreenProps) {
  const product = furnitureCatalog.find(
    (item) => item.name === productName,
  )

  const [selectedColor, setSelectedColor] = useState(
    product?.colors[0] ?? '',
  )
  const [quantity, setQuantity] = useState(1)
  const [saved, setSaved] = useState(false)

  if (!product) {
    return (
      <section className="screen-page product-details-screen">
        <button
          className="product-details-back"
          type="button"
          onClick={onBack}
        >
          <ArrowLeft size={19} />
          Back to catalogue
        </button>

        <div className="product-details-not-found">
          <h1>Product not found</h1>
          <p>This item may no longer be in the catalogue.</p>
          <button type="button" onClick={onBack}>
            Return to catalogue
          </button>
        </div>
      </section>
    )
  }

  const similarProducts = furnitureCatalog
    .filter(
      (item) =>
        item.id !== product.id &&
        item.rooms.some((room) => product.rooms.includes(room)),
    )
    .slice(0, 3)

  return (
    <section className="screen-page product-details-screen">
      <button
        className="product-details-back"
        type="button"
        onClick={onBack}
      >
        <ArrowLeft size={19} />
        <span>Back to catalogue</span>
      </button>

      <div className="product-details-layout">
        <div className="product-details-gallery">
          <div className="product-details-main-image">
            <img src={product.image} alt={product.name} />

            <button
              className={`product-details-favourite${saved ? ' is-saved' : ''}`}
              type="button"
              aria-label={saved ? 'Remove from favourites' : 'Add to favourites'}
              aria-pressed={saved}
              onClick={() => setSaved((current) => !current)}
            >
              <Heart
                size={21}
                weight={saved ? 'fill' : 'regular'}
              />
            </button>
          </div>

          <p className="product-details-image-note">
            Product image for demonstration
          </p>
        </div>

        <div className="product-details-info">
          <p className="screen-eyebrow">
            {product.rooms.join(' · ')}
          </p>

          <h1>{product.name}</h1>

          <p className="product-details-category">
            {product.category}
          </p>

          <p className="product-details-price">
            RM {product.price.toLocaleString('en-MY')}
          </p>

          <p className="product-details-demo-note">
            Demonstration price — not a verified retail listing.
          </p>

          <div className="product-details-divider" />

          <section className="product-details-option">
            <h2>Colour</h2>
            <div className="product-details-colours">
              {product.colors.map((color) => (
                <button
                  className={`product-colour-option${selectedColor === color ? ' is-selected' : ''}`}
                  key={color}
                  type="button"
                  aria-pressed={selectedColor === color}
                  onClick={() => setSelectedColor(color)}
                >
                  <span>{color}</span>
                  {selectedColor === color && (
                    <Check size={15} aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>
          </section>

          <section className="product-details-option">
            <h2>Quantity</h2>
            <div className="product-details-quantity">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() =>
                  setQuantity((current) => Math.max(1, current - 1))
                }
              >
                <Minus size={16} />
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                aria-label="Increase quantity"
                disabled={quantity >= 10}
                onClick={() =>
                  setQuantity((current) => Math.min(10, current + 1))
                }
              >
                <Plus size={16} />
              </button>
            </div>
          </section>

          <button
            className="product-details-add-button"
            type="button"
            onClick={() => onAddToProject(product)}
          >
            Add to Project
          </button>

          <section className="product-details-specifications">
            <h2>Product information</h2>

            <div>
              <span>Material</span>
              <span>{product.material}</span>
            </div>

            <div>
              <span>Category</span>
              <span>{product.category}</span>
            </div>

            <div>
              <span>Suitable rooms</span>
              <span>{product.rooms.join(', ')}</span>
            </div>

            <div>
              <span>Styles</span>
              <span>{product.styles.join(', ')}</span>
            </div>

            <div>
              <span>Selected colour</span>
              <span>{selectedColor || 'Not selected'}</span>
            </div>

            <div>
              <span>Quantity</span>
              <span>{quantity}</span>
            </div>
          </section>
        </div>
      </div>

      <section className="product-details-similar">
        <p className="screen-eyebrow">Keep exploring</p>
        <h2>Similar furniture</h2>

        {similarProducts.length > 0 ? (
          <div className="product-similar-grid">
            {similarProducts.map((item) => (
              <button
                className="product-similar-card"
                key={item.id}
                type="button"
                onClick={() => onSelectSimilar(item.name)}
              >
                <img src={item.image} alt={item.name} />
                <span>{item.name}</span>
                <span className="product-similar-price">
                  RM {item.price.toLocaleString('en-MY')}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <p className="product-details-no-similar">
            More similar items will be added later.
          </p>
        )}
      </section>
    </section>
  )
}
