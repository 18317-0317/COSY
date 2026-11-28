
import React, { useEffect, useRef, useState } from 'react'
import { recommendations } from '../data/recommendations'
import { playSound } from '../services/soundManager'
import './InspiredForYouScreen.css'

type InspiredForYouScreenProps = {
  onBack: () => void
}

type ImageWithFallbackProps = {
  src: string
  alt: string
  className: string
}

function ImageWithFallback({
  src,
  alt,
  className,
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    setHasError(false)
  }, [src])

  if (hasError) {
    return (
      <div className={`${className} image - fallback`}>
        <span className="fallback-icon" aria-hidden="true">
          ▧
        </span>
        <span>Image coming soon</span>
      </div>
    )
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
    />
  )
}

type BeforeAfterSliderProps = {
  beforeSrc: string
  afterSrc: string
  alt: string
  resetKey: string
  animateToAfter: boolean
}

function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  alt,
  resetKey,
  animateToAfter,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(70)
  const [beforeError, setBeforeError] = useState(false)
  const [afterError, setAfterError] = useState(false)
  const [isDragging, setIsDragging] = useState(false)

  const sliderRef = useRef<HTMLDivElement>(null)
  const animationFrameRef = useRef<number | null>(null)
  const positionRef = useRef(70)
  const isDraggingRef = useRef(false)
  const hasAnimatedRef = useRef(false)

  function changePosition(nextPosition: number) {
    const clampedPosition = Math.max(0, Math.min(100, nextPosition))

    positionRef.current = clampedPosition
    setPosition(clampedPosition)
  }

  function stopAnimation() {
    if (animationFrameRef.current !== null) {
      cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = null
    }
  }

  useEffect(() => {
    setBeforeError(false)
    setAfterError(false)

    // Initial load starts at 70% Before.
    // Later button clicks animate from the current position.
    if (!hasAnimatedRef.current) {
      changePosition(70)
      hasAnimatedRef.current = true
    }
  }, [resetKey])

  useEffect(() => {
    stopAnimation()

    // The first render should show 70% Before.
    // Subsequent changes animate in the requested direction.
    const startPosition = positionRef.current
    const endPosition = animateToAfter ? 100 : 0

    // If the animation direction changes, animate from the current
    // position rather than resetting to 70%.
    if (startPosition === endPosition) {
      return
    }

    const duration = 1200
    let startTime: number | null = null
    let frameId: number | null = null

    const animate = (timestamp: number) => {
      if (isDraggingRef.current) {
        animationFrameRef.current = null
        return
      }

      if (startTime === null) {
        startTime = timestamp
      }

      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      const easedProgress = 1 - Math.pow(1 - progress, 3)

      const nextPosition =
        startPosition + (endPosition - startPosition) * easedProgress

      changePosition(nextPosition)

      if (progress < 1) {
        frameId = requestAnimationFrame(animate)
        animationFrameRef.current = frameId
      } else {
        animationFrameRef.current = null
      }
    }

    frameId = requestAnimationFrame(animate)
    animationFrameRef.current = frameId

    return () => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId)
      }

      animationFrameRef.current = null
    }
  }, [animateToAfter, resetKey])

  useEffect(() => {
    return () => {
      stopAnimation()
    }
  }, [])

  function updatePosition(clientX: number) {
    const slider = sliderRef.current
    if (!slider) return

    const rect = slider.getBoundingClientRect()
    if (rect.width === 0) return

    const nextPosition = ((clientX - rect.left) / rect.width) * 100
    changePosition(nextPosition)
  }

  function handlePointerDown(
    event: React.PointerEvent<HTMLDivElement>,
  ) {
    stopAnimation()

    isDraggingRef.current = true
    setIsDragging(true)

    event.currentTarget.setPointerCapture(event.pointerId)
    updatePosition(event.clientX)
  }

  function handlePointerMove(
    event: React.PointerEvent<HTMLDivElement>,
  ) {
    if (!isDraggingRef.current) return
    updatePosition(event.clientX)
  }

  function handlePointerUp() {
    isDraggingRef.current = false
    setIsDragging(false)
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLDivElement>,
  ) {
    let nextPosition = positionRef.current

    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      nextPosition -= 2
    } else if (
      event.key === 'ArrowRight' ||
      event.key === 'ArrowUp'
    ) {
      nextPosition += 2
    } else if (event.key === 'Home') {
      nextPosition = 0
    } else if (event.key === 'End') {
      nextPosition = 100
    } else {
      return
    }

    event.preventDefault()
    stopAnimation()
    changePosition(nextPosition)
  }

  if (beforeError && afterError) {
    return (
      <div className="inspired-hero-image image-fallback">
        <span className="fallback-icon" aria-hidden="true">
          ▧
        </span>
        <span>Image coming soon</span>
      </div>
    )
  }

  if (beforeError) {
    return (
      <ImageWithFallback
        className="inspired-hero-image"
        src={afterSrc}
        alt={alt}
      />
    )
  }

  if (afterError) {
    return (
      <ImageWithFallback
        className="inspired-hero-image"
        src={beforeSrc}
        alt={alt}
      />
    )
  }

  return (
    <div
      ref={sliderRef}
      className={`inspired-before-after${isDragging ? ' is-dragging' : ''}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      role="slider"
      tabIndex={0}
      aria-label="Before and after bedroom comparison"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      aria-valuetext={`${Math.round(position)}% Before, ${Math.round(100 - position)}% After`}
    >
      <img
        className="inspired-comparison-image inspired-comparison-after"
        src={afterSrc}
        alt={alt}
        draggable={false}
        onError={() => setAfterError(true)}
      />

      <div
        className="inspired-comparison-before-layer"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          className="inspired-comparison-image"
          src={beforeSrc}
          alt=""
          draggable={false}
          onError={() => setBeforeError(true)}
        />
      </div>

      <span className="inspired-comparison-label inspired-before-label">
        Before
      </span>

      <span className="inspired-comparison-label inspired-after-label">
        After
      </span>

      <div
        className="inspired-comparison-handle"
        style={{ left: `${position}%` }}
        aria-hidden="true"
      >
        <span className="inspired-comparison-handle-line" />
        <span className="inspired-comparison-handle-button">
          ↔
        </span>
      </div>
    </div>
  )
}

const alternateHeadings: Record<string, string> = {
  'Warm Japandi': 'Find Your Calm',
  'Modern Minimalist': 'Less, But Better',
  'Mid-Century Modern': 'Timeless by Design',
  'Organic Bohemian': 'Naturally at Home',
}

function FlipHeading({ title }: { title: string }) {
  const alternate = alternateHeadings[title] ?? title

  return (
    <h1 className="inspired-flip-heading">
      <span className="inspired-flip-original">
        {title} Bedroom
      </span>

      <span className="inspired-flip-alternate" aria-hidden="true">
        {alternate}
      </span>
    </h1>
  )
}

export default function InspiredForYouScreen({
  onBack,
}: InspiredForYouScreenProps) {
  const [styleIndex, setStyleIndex] = useState(0)
  const [variationIndex, setVariationIndex] = useState(0)
  const [sliderAnimationKey, setSliderAnimationKey] = useState(0)
  const [animateToAfter, setAnimateToAfter] = useState(true)

  const currentStyle = recommendations[styleIndex]
  const currentVariation = currentStyle.variations[variationIndex]

  function exploreThisStyle() {
    const variations = currentStyle.variations

    if (variations.length <= 1) return
    playSound('select')
    const otherVariations = variations
      .map((_, index) => index)
      .filter((index) => index !== variationIndex)

    const randomIndex = Math.floor(
      Math.random() * otherVariations.length,
    )

    setVariationIndex(otherVariations[randomIndex])
    setSliderAnimationKey((previousKey) => previousKey + 1)
    setAnimateToAfter((previousDirection) => !previousDirection)
  }

  function tryAnotherRecommendation() {
    playSound('select')

    setStyleIndex(
      (previousIndex) => (previousIndex + 1) % recommendations.length,
    )
    setVariationIndex(0)
    setSliderAnimationKey(0)
    setAnimateToAfter(true)
  }

  return (
    <main className="inspired-screen">
      <header className="inspired-header">
        <button
          type="button"
          className="inspired-back-button"
          onClick={() => {
            playSound('close')
            onBack()
          }}
        >
          <span aria-hidden="true">←</span>
          <span>Back</span>
        </button>

        <span className="inspired-eyebrow">CURATED FOR YOU</span>
      </header>

      <section className="inspired-intro">
        <p className="inspired-style-label">{currentStyle.title}</p>

        <FlipHeading title={currentStyle.title} />

        <p className="inspired-description">
          {currentStyle.description}
        </p>
      </section>

      <section
        className="inspired-hero-section"
        aria-label="Bedroom inspiration"
      >
        <BeforeAfterSlider
          key={currentVariation.id}
          beforeSrc={currentVariation.heroImage}
          afterSrc={currentVariation.heroImage.replace(
            '-1.png',
            '-2.png',
          )}
          alt={`${currentStyle.title} bedroom design`}
          resetKey={`${currentVariation.id} -${sliderAnimationKey} `}
          animateToAfter={animateToAfter}
        />
      </section>

      <div className="inspired-actions">
        <button
          type="button"
          className="inspired-primary-button"
          onClick={exploreThisStyle}
          disabled={currentStyle.variations.length <= 1}
        >
          Explore This Style
        </button>

        <button
          type="button"
          className="inspired-secondary-button"
          onClick={tryAnotherRecommendation}
        >
          Try Another Recommendation
        </button>
      </div>

      <section className="inspired-palette-section">
        <h2>Color palette</h2>

        <div className="inspired-palette">
          {currentStyle.palette.map((color) => (
            <div className="inspired-color-item" key={color}>
              <span
                className="inspired-color-swatch"
                style={{ backgroundColor: color }}
                aria-label={`Color ${color} `}
                title={color}
              />

              <span className="inspired-color-code">{color}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="inspired-furniture-section">
        <div className="inspired-section-heading">
          <h2>Furniture in this room</h2>
          <span>{currentVariation.furniture.length} items</span>
        </div>

        <div className="inspired-furniture-list">
          {currentVariation.furniture.map((item) => (
            <article
              className="inspired-furniture-row"
              key={item.id}
            >
              <ImageWithFallback
                className="inspired-furniture-thumbnail"
                src={item.thumbnail}
                alt={item.name}
              />

              <div className="inspired-furniture-info">
                <h3>{item.name}</h3>
                <p>{item.category}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="inspired-tip">
        <span className="inspired-tip-label">DESIGNER'S TIP</span>
        <p>{currentVariation.designerTip}</p>
      </section>
    </main>
  )
}