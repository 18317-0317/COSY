
import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowsDownUp,
  MagnifyingGlass,
  SlidersHorizontal,
  X,
} from '@phosphor-icons/react'
import {
  furnitureCatalog,
  type CatalogProduct,
} from '../data/furnitureCatalog'
import './FurnitureCategoryScreen.css'

type FurnitureCategoryScreenProps = {
  room: string
  category: string
  onBack: () => void
  onSelectFurniture: (name: string) => void
}

type SortOption = 'recommended' | 'price-low' | 'price-high' | 'name'
const mainCategoryMap: Record<string, string[]> = {
  Chairs: [
    'Armchairs',
    'Bedroom Chairs',
    'Dining Chairs',
    'Office Chairs',
    'Bar Stools',
  ],
  Tables: [
    'Coffee Tables',
    'Dining Tables',
    'Nightstands',
    'Kitchen Islands',
  ],
  Sofas: ['Sofas'],
  Lighting: ['Lighting', 'Desk Lamps'],
  Beds: ['Beds'],
  Storage: [
    'Wardrobes',
    'Dressers',
    'Storage',
    'Shelving',
    'Kitchen Cabinets',
    'TV Consoles',
  ],
  'Desks & Office': [
    'Desks',
    'Office Chairs',
    'Bookcases',
  ],
  'Home Decor': [
    'Accessories',
    'Sideboards',
    'Display Cabinets',
    'Bar Carts',
  ],
  'Rugs & Carpets': ['Rugs & Carpets'],
}


export function FurnitureCategoryScreen({
  room,
  category,
  onBack,
  onSelectFurniture,
}: FurnitureCategoryScreenProps) {
  const [search, setSearch] = useState('')
  const [selectedStyle, setSelectedStyle] = useState('All styles')
  const [sortBy, setSortBy] = useState<SortOption>('recommended')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const availableStyles = useMemo(() => {
    const categories = mainCategoryMap[category] ?? [category]

    const styles = furnitureCatalog
      .filter(
        (item) =>
          (!room || item.rooms.includes(room)) &&
          categories.includes(item.category),
      )
      .flatMap((item) => item.styles)

    return ['All styles', ...Array.from(new Set(styles)).sort()]
  }, [room, category])

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase()
    const categories = mainCategoryMap[category] ?? [category]

    const results = furnitureCatalog.filter((item) => {
      const matchesRoom = !room || item.rooms.includes(room)
      const matchesCategory = categories.includes(item.category)

      const matchesSearch =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.material.toLowerCase().includes(query) ||
        item.styles.some((style) =>
          style.toLowerCase().includes(query),
        )

      const matchesStyle =
        selectedStyle === 'All styles' ||
        item.styles.includes(selectedStyle)

      return (
        matchesRoom &&
        matchesCategory &&
        matchesSearch &&
        matchesStyle
      )
    })

    switch (sortBy) {
      case 'price-low':
        return [...results].sort((a, b) => a.price - b.price)
      case 'price-high':
        return [...results].sort((a, b) => b.price - a.price)
      case 'name':
        return [...results].sort((a, b) =>
          a.name.localeCompare(b.name),
        )
      default:
        return results
    }
  }, [room, category, search, selectedStyle, sortBy])

  function clearFilters() {
    setSearch('')
    setSelectedStyle('All styles')
    setSortBy('recommended')
  }

  function handleProductClick(product: CatalogProduct) {
    onSelectFurniture(product.name)
  }

  return (
    <section className="screen-page furniture-category-screen">
      <button
        className="furniture-category-back"
        type="button"
        onClick={onBack}
      >
        <ArrowLeft size={19} aria-hidden="true" />
        <span>Back to {room ? `${room} collection` : 'Explore'}</span>
      </button>

      <header className="furniture-category-intro">
        <p className="screen-eyebrow">
          {room ? `${room} collection` : 'All furniture'}
        </p>
        <h1>{category}</h1>
        <p>
          Explore furniture selected for your space and style.
        </p>
      </header>

      <label className="category-search">
        <MagnifyingGlass size={19} aria-hidden="true" />
        <input
          type="search"
          placeholder={`Search ${category.toLowerCase()}`}
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        {search && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setSearch('')}
          >
            <X size={17} aria-hidden="true" />
          </button>
        )}
      </label>

      <div className="category-toolbar">
        <span className="category-results-count" aria-live="polite">
          {filteredProducts.length}{' '}
          {filteredProducts.length === 1 ? 'item' : 'items'}
        </span>

        <button
          className={`category-filter-toggle${filtersOpen ? ' is-active' : ''}`}
          type="button"
          aria-expanded={filtersOpen}
          onClick={() => setFiltersOpen((current) => !current)}
        >
          <SlidersHorizontal size={16} aria-hidden="true" />
          Filters
        </button>

        <label className="category-sort">
          <ArrowsDownUp size={15} aria-hidden="true" />
          <span className="visually-hidden">Sort products</span>
          <select
            value={sortBy}
            onChange={(event) =>
              setSortBy(event.target.value as SortOption)
            }
          >
            <option value="recommended">Recommended</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </label>
      </div>

      {filtersOpen && (
        <section className="category-filter-panel">
          <label htmlFor="category-style-filter">Style</label>
          <select
            id="category-style-filter"
            value={selectedStyle}
            onChange={(event) => setSelectedStyle(event.target.value)}
          >
            {availableStyles.map((style) => (
              <option key={style} value={style}>
                {style}
              </option>
            ))}
          </select>

          <button type="button" onClick={clearFilters}>
            Reset filters
          </button>
        </section>
      )}

      {selectedStyle !== 'All styles' && (
        <div className="category-active-filter">
          <span>{selectedStyle}</span>
          <button
            type="button"
            aria-label="Remove style filter"
            onClick={() => setSelectedStyle('All styles')}
          >
            <X size={14} aria-hidden="true" />
          </button>
        </div>
      )}

      {filteredProducts.length > 0 ? (
        <div className="category-product-grid">
          {filteredProducts.map((product) => (
            <button
              className="category-product-card"
              key={product.id}
              type="button"
              onClick={() => handleProductClick(product)}
            >
              <div className="category-product-image-wrap">
                <img src={product.image} alt={product.name} />
              </div>

              <span className="category-product-name">
                {product.name}
              </span>

              <span className="category-product-material">
                {product.material}
              </span>

              <span className="category-product-price">
                RM {product.price.toLocaleString('en-MY')}
              </span>

              <span className="category-product-demo">
                Demo product
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="category-empty-state">
          <p>No matching furniture found</p>
          <span>
            Try another search or reset your style filter.
          </span>
          <button type="button" onClick={clearFilters}>
            Clear search and filters
          </button>
        </div>
      )}
    </section>
  )
}
