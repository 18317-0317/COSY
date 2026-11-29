
import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ArrowLeft, ArrowRight } from '@phosphor-icons/react'
import type { FurnitureItem } from '../data/sampleContent'
import './PhotoStackShuffle.css'
import { playSound } from '../services/soundManager'
type PhotoStackShuffleProps = {
  items: FurnitureItem[]
  onSelectFurniture: (item: FurnitureItem) => void
}

type Direction = 'next' | 'previous'

export function PhotoStackShuffle({
  items,
  onSelectFurniture,
}: PhotoStackShuffleProps) {
  const [order, setOrder] = useState(() =>
    items.map((item) => item.id),
  )
  const [animating, setAnimating] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const stackRef = useRef<HTMLDivElement>(null)
  const initializedRef = useRef(false)
  const pendingSwapRef = useRef(false)
  const animationRef = useRef<gsap.core.Tween | null>(null)

  const orderedItems = order
    .map((id) => items.find((item) => item.id === id))
    .filter((item): item is FurnitureItem => Boolean(item))


  const totalItems = orderedItems.length

  // Keep the stack synchronized when the furniture list changes.
  useLayoutEffect(() => {
    const nextIds = items.map((item) => item.id)

    setOrder((current) => {
      const unchanged =
        current.length === nextIds.length &&
        current.every((id, index) => id === nextIds[index])

      return unchanged ? current : nextIds
    })
    setCurrentIndex(0)
  }, [items])

  // Position the cards and animate their new stack positions.
  useLayoutEffect(() => {
    const stack = stackRef.current
    if (!stack) return

    const cards = Array.from(
      stack.querySelectorAll<HTMLElement>('.photo-stack-card'),
    )

    if (!cards.length) return

    cards.forEach((card, index) => {
      const depth = index

      const target = {
        xPercent: -50,
        yPercent: -50,
        x: depth === 0 ? 0 : depth % 2 === 0 ? -depth * 5 : depth * 5,
        y: depth * 5,
        rotation: depth === 0 ? 0 : depth % 2 === 0 ? -depth * 2 : depth * 2,
        scale: 1 - depth * 0.025,
        zIndex: cards.length - index,
      }

      if (!initializedRef.current) {
        gsap.set(card, target)
      } else {
        gsap.to(card, {
          ...target,
          duration: 0.45,
          ease: 'power2.out',
          overwrite: 'auto',
        })
      }
    })

    initializedRef.current = true

    if (pendingSwapRef.current) {
      pendingSwapRef.current = false

      const finishTimer = gsap.delayedCall(0.5, () => {
        setAnimating(false)
      })

      return () => {
        finishTimer.kill()
      }
    }
  }, [order])

  // Clean up animations when the component unmounts.
  useLayoutEffect(() => {
    return () => {
      animationRef.current?.kill()
    }
  }, [])

  function changeFurniture(direction: Direction) {
    if (animating || orderedItems.length < 2) return

    const stack = stackRef.current
    if (!stack) return

    const cards = Array.from(
      stack.querySelectorAll<HTMLElement>('.photo-stack-card'),
    )

    const movingCard =
      direction === 'next' ? cards[0] : cards[cards.length - 1]

    if (!movingCard) return
    playSound('select')
    setAnimating(true)

    const distance = stack.clientWidth + movingCard.offsetWidth

    animationRef.current = gsap.to(movingCard, {
      x: direction === 'next' ? distance : -distance,
      rotation: direction === 'next' ? 18 : -18,
      duration: 0.4,
      ease: 'power2.in',
      overwrite: 'auto',
      onComplete: () => {
        pendingSwapRef.current = true
        setCurrentIndex((current) =>
          direction === 'next'
            ? (current + 1) % orderedItems.length
            : (current - 1 + orderedItems.length) % orderedItems.length,
        )
        setOrder((current) => {
          if (direction === 'next') {
            return [...current.slice(1), current[0]]
          }

          return [
            current[current.length - 1],
            ...current.slice(0, -1),
          ]
        })
      },
    })
  }

  return (
    <div className="photo-stack-section">
      <div className="photo-stack-stage">
        <div
          className="photo-stack"
          ref={stackRef}
          aria-label="Popular furniture photo stack"
        >
          {orderedItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`photo-stack-card${index === 0 ? ' is-top' : ''}`}
              onClick={() => {
                if (!animating) {
                  playSound('open')
                  onSelectFurniture(item)
                }
              }}
              disabled={animating}
              tabIndex={index === 0 ? 0 : -1}
              aria-label={`View details for ${item.name}`}
            >
              <img src={item.image} alt={item.name} />

              <span className="photo-stack-caption">
                {item.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="photo-stack-navigation">
        <button
          type="button"
          className="photo-stack-arrow"
          onClick={() => changeFurniture('previous')}
          disabled={animating || totalItems < 2}
          aria-label="Previous furniture"
        >
          <ArrowLeft size={22} weight="bold" />
        </button>

        <span className="photo-stack-counter" aria-live="polite">
          {totalItems > 0
            ? `${currentIndex + 1} / ${totalItems}`
            : '0 / 0'}
        </span>

        <button
          type="button"
          className="photo-stack-arrow"
          onClick={() => changeFurniture('next')}
          disabled={animating || totalItems < 2}
          aria-label="Next furniture"
        >
          <ArrowRight size={22} weight="bold" />
        </button>
      </div>
    </div>
  )
}
