
import { useEffect, useMemo, useState } from 'react'
import type React from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  MagnifyingGlass,
  X,
} from '@phosphor-icons/react'
import {
  furnitureCategories,
  popularFurniture,
  roomCollections,
  styleCollections,
  type FurnitureItem,
} from '../data/sampleContent'
import { getTranslations, type Language } from '../i18n/language'
import './ExploreScreen.css'

type ExploreScreenProps = {
  onSelectRoom: (room: string) => void
  onSelectCategory?: (category: string) => void
  onAddToARView: (modelPath: string) => void
  language: Language
}

export function ExploreScreen({
  onSelectRoom,
  onSelectCategory,
  onAddToARView,
  language,
}: ExploreScreenProps) {
  const t = getTranslations(language).explore

  const [search, setSearch] = useState('')
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null)
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null)
  const [showAll, setShowAll] = useState(false)
  const [selectedFurniture, setSelectedFurniture] =
    useState<FurnitureItem | null>(null)
  const [activeRoomIndex, setActiveRoomIndex] = useState(0)

  const roomCount = roomCollections.length

  function getRoomOffset(index: number) {
    if (roomCount === 0) return 0

    let offset = index - activeRoomIndex

    // Use the shortest direction around the carousel.
    if (offset > roomCount / 2) {
      offset -= roomCount
    } else if (offset < -roomCount / 2) {
      offset += roomCount
    }

    return offset
  }

  function goToRoom(index: number) {
    if (roomCount === 0) return

    setActiveRoomIndex((index + roomCount) % roomCount)
  }

  function goToPreviousRoom() {
    goToRoom(activeRoomIndex - 1)
  }

  function goToNextRoom() {
    goToRoom(activeRoomIndex + 1)
  }

  // Automatically advance the carousel.
  useEffect(() => {
    if (roomCount <= 1) return

    const timer = window.setInterval(() => {
      setActiveRoomIndex((current) => (current + 1) % roomCount)
    }, 4500)

    return () => window.clearInterval(timer)
  }, [roomCount])

  const hasFilters =
    search.trim() !== '' ||
    selectedRoom !== null ||
    selectedStyle !== null

  const filteredFurniture = useMemo(() => {
    const query = search.trim().toLowerCase()

    return popularFurniture.filter((item) => {
      const matchesSearch =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.rooms.some((room) => room.toLowerCase().includes(query)) ||
        item.styles.some((style) => style.toLowerCase().includes(query))

      const matchesRoom =
        selectedRoom === null || item.rooms.includes(selectedRoom)

      const matchesStyle =
        selectedStyle === null || item.styles.includes(selectedStyle)

      return matchesSearch && matchesRoom && matchesStyle
    })
  }, [search, selectedRoom, selectedStyle])

  function toggleStyle(style: string) {
    setSelectedStyle((current) => (current === style ? null : style))
    setShowAll(false)
  }

  function clearFilters() {
    setSearch('')
    setSelectedRoom(null)
    setSelectedStyle(null)
    setShowAll(false)
  }

  function handleSearchChange(value: string) {
    setSearch(value)
    setShowAll(false)
  }

  function handleSelectCategory(category: string) {
    if (onSelectCategory) {
      onSelectCategory(category)
      return
    }

    // Fallback if category navigation is not connected in App.tsx.
    setSearch(category)
    setSelectedRoom(null)
    setSelectedStyle(null)
    setShowAll(false)
  }

  return (
    <section
      className="screen-page explore-screen"
      aria-labelledby="explore-title"
    >
      <header className="screen-intro">
        <p className="screen-eyebrow">{t.eyebrow}</p>
        <h1 id="explore-title">{t.title}</h1>
      </header>

      <label className="search-field">
        <MagnifyingGlass size={20} aria-hidden="true" />
        <input
          type="search"
          placeholder={t.searchPlaceholder}
          value={search}
          onChange={(event) => handleSearchChange(event.target.value)}
        />
      </label>

      {hasFilters && (
        <div className="explore-active-filters" aria-live="polite">
          <span>
            {filteredFurniture.length}{' '}
            {filteredFurniture.length === 1 ? t.item : t.items} {t.found}
          </span>

          <button type="button" onClick={clearFilters}>
            {t.clearFilters} <X size={14} aria-hidden="true" />
          </button>
        </div>
      )}

      {hasFilters ? (
        <section
          className="discover-section popular-section"
          aria-labelledby="matching-title"
        >
          <div className="section-heading">
            <h2 id="matching-title">{t.matchingFurniture}</h2>
          </div>

          {filteredFurniture.length > 0 ? (
            <div className="popular-carousel">
              {filteredFurniture.map((item, index) => (
                <button
                  type="button"
                  className="popular-card explore-animated-card"
                  key={item.name}
                  style={{ '--i': index } as React.CSSProperties}
                  onClick={() => setSelectedFurniture(item)}
                >
                  <img src={item.image} alt={item.name} />
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="explore-empty-state">
              <p>{t.noMatches}</p>
              <span>{t.tryAnother}</span>
              <button type="button" onClick={clearFilters}>
                {t.clearFilters}
              </button>
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Shop by Room — Focus Carousel */}
          <section
            className="discover-section room-section"
            aria-labelledby="shop-room-title"
          >
            <h2 id="shop-room-title">{t.shopByRoom}</h2>

            <div
              className="room-focus-carousel"
              role="region"
              aria-roledescription="carousel"
              aria-label={t.shopByRoom}
              onTouchStart={(event) => {
                const touch = event.touches[0]

                if (touch) {
                  event.currentTarget.dataset.touchStartX = String(
                    touch.clientX,
                  )
                }
              }}
              onTouchEnd={(event) => {
                const startX = Number(
                  event.currentTarget.dataset.touchStartX,
                )
                const endX = event.changedTouches[0]?.clientX

                if (endX === undefined || !Number.isFinite(startX)) return

                const difference = endX - startX

                if (Math.abs(difference) > 40) {
                  if (difference < 0) {
                    goToNextRoom()
                  } else {
                    goToPreviousRoom()
                  }
                }
              }}
            >
              <div className="room-focus-stage">
                {roomCollections.map((room, index) => {
                  const offset = getRoomOffset(index)
                  const distance = Math.abs(offset)
                  const isActive = offset === 0
                  const visible = distance <= 2

                  const scale =
                    distance === 0 ? 1 : distance === 1 ? 0.82 : 0.68

                  const opacity =
                    distance === 0 ? 1 : distance === 1 ? 0.62 : 0.24

                  const blur =
                    distance === 0 ? 0 : distance === 1 ? 2 : 4

                  return (
                    <button
                      key={room.label}
                      type="button"
                      className={`room-tile room-focus-card ${isActive ? 'is-active' : ''
                        }`}
                      aria-label={`${room.label}${isActive ? ', active room' : ', show room'
                        }`}
                      aria-current={isActive ? 'true' : undefined}
                      tabIndex={visible ? 0 : -1}
                      style={
                        {
                          '--room-offset': offset,
                          '--room-scale': scale,
                          '--room-opacity': opacity,
                          '--room-blur': `${blur}px`,
                          backgroundImage: `linear-gradient(0deg, rgb(20 17 22 / 58%), transparent 68%), url("${room.image}")`,
                          zIndex: 10 - distance,
                          visibility: visible ? 'visible' : 'hidden',
                          pointerEvents: visible ? 'auto' : 'none',
                        } as React.CSSProperties
                      }
                      onClick={() => {
                        if (!isActive) {
                          goToRoom(index)
                        } else {
                          onSelectRoom(room.label)
                        }
                      }}
                    >
                      <span>{room.label}</span>
                    </button>
                  )
                })}
              </div>

              <div className="room-focus-controls">
                <button
                  type="button"
                  className="room-focus-arrow"
                  aria-label="Previous room"
                  onClick={goToPreviousRoom}
                >
                  <ArrowLeft size={18} aria-hidden="true" />
                </button>

                <div className="room-focus-dots" aria-label="Choose a room">
                  {roomCollections.map((room, index) => (
                    <button
                      key={room.label}
                      type="button"
                      className={`room-focus-dot ${index === activeRoomIndex ? 'is-active' : ''
                        }`}
                      aria-label={`Show ${room.label}`}
                      aria-current={
                        index === activeRoomIndex ? 'true' : undefined
                      }
                      onClick={() => goToRoom(index)}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className="room-focus-arrow"
                  aria-label="Next room"
                  onClick={goToNextRoom}
                >
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>

          {/* Explore by Style */}
          <section
            className="discover-section"
            aria-labelledby="style-title"
          >
            <h2 id="style-title">{t.exploreByStyle}</h2>

            <div className="style-list">
              {styleCollections.map((style) => (
                <button
                  type="button"
                  key={style}
                  aria-pressed={selectedStyle === style}
                  className={selectedStyle === style ? 'is-selected' : ''}
                  onClick={() => toggleStyle(style)}
                >
                  {style}
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              ))}
            </div>
          </section>

          {/* Popular Furniture */}
          <section
            className="discover-section popular-section"
            aria-labelledby={showAll ? 'categories-title' : 'popular-title'}
          >
            <div className="section-heading">
              <h2 id={showAll ? 'categories-title' : 'popular-title'}>
                {showAll ? t.furnitureCategories : t.popularFurniture}
              </h2>

              <button
                className="text-button"
                type="button"
                onClick={() => setShowAll((current) => !current)}
              >
                {showAll ? t.back : t.viewAll}
              </button>
            </div>

            {showAll ? (
              <>
                <p className="category-intro">{t.categoryIntro}</p>

                <div className="category-grid">
                  {furnitureCategories.map((category, index) => (
                    <button
                      type="button"
                      className="category-card explore-animated-card"
                      key={category.label}
                      style={{ '--i': index } as React.CSSProperties}
                      onClick={() => handleSelectCategory(category.label)}
                    >
                      <img src={category.image} alt={category.label} />

                      <span className="category-card-title">
                        {category.label}
                      </span>

                      <span className="category-description">
                        {category.description}
                      </span>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="popular-carousel">
                {filteredFurniture.map((item, index) => (
                  <button
                    type="button"
                    className="popular-card explore-animated-card"
                    key={item.name}
                    style={{ '--i': index } as React.CSSProperties}
                    onClick={() => setSelectedFurniture(item)}
                  >
                    <img src={item.image} alt={item.name} />
                    <span>{item.name}</span>
                  </button>
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {/* Furniture Details Popup */}
      {selectedFurniture && (
        <div
          className="furniture-detail-backdrop"
          onClick={() => setSelectedFurniture(null)}
        >
          <section
            className="furniture-detail"
            role="dialog"
            aria-modal="true"
            aria-labelledby="furniture-detail-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="furniture-detail-close"
              type="button"
              aria-label={t.closeDetails}
              onClick={() => setSelectedFurniture(null)}
            >
              <X size={21} />
            </button>


            <img
              className={`furniture-detail-image ${selectedFurniture.id === 'lamp' ? 'furniture-detail-image--lamp' : ''
                }`}
              src={selectedFurniture.image}
              alt={selectedFurniture.name}
            />


            <div className="furniture-detail-content">
              <p className="screen-eyebrow">{t.furnitureDetails}</p>

              <h2 id="furniture-detail-title">
                {selectedFurniture.name}
              </h2>

              <p className="furniture-detail-label">{t.suitableRooms}</p>

              <div className="furniture-detail-tags">
                {selectedFurniture.rooms.map((room) => (
                  <span key={room}>{room}</span>
                ))}
              </div>

              <p className="furniture-detail-label">{t.styles}</p>

              <div className="furniture-detail-tags">
                {selectedFurniture.styles.map((style) => (
                  <span key={style}>{style}</span>
                ))}
              </div>


              {selectedFurniture.modelPath && (
                <button
                  className="furniture-detail-ar"
                  type="button"
                  onClick={() => {
                    onAddToARView(selectedFurniture.modelPath!)
                    setSelectedFurniture(null)
                  }}
                >
                  <Camera size={19} />
                  Add to AR View
                </button>
              )}

              <button
                className="furniture-detail-done"
                type="button"
                onClick={() => setSelectedFurniture(null)}
              >
                <ArrowLeft size={17} />
                {t.backToExplore}
              </button>
            </div>
          </section>
        </div>
      )}
    </section>
  )
}
