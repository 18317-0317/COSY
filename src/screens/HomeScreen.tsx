import { useEffect, useRef, useState } from 'react'

import { ArrowRight, Armchair, Sparkle } from '@phosphor-icons/react'
import { CosyLogo } from '../components/CosyLogo'
import { StarButton } from '../components/StarButton'
import { homeContent } from '../data/homeContent'
import { getTranslations, type Language } from '../i18n/language'
import './HomeScreen.css'
import { playSound } from '../services/soundManager'
type HomeScreenProps = {
  onNavigate: (screen: string) => void
  language: Language
}

export function HomeScreen({ onNavigate, language }: HomeScreenProps) {
  const t = getTranslations(language).home
  const [isInspiredTransitioning, setIsInspiredTransitioning] = useState(false)
  const [isExploreTransitioning, setIsExploreTransitioning] = useState(false)

  const exploreTransitionTimer = useRef<number | null>(null)
  const inspiredTransitionTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (inspiredTransitionTimer.current !== null) {
        window.clearTimeout(inspiredTransitionTimer.current)
      }

      if (exploreTransitionTimer.current !== null) {
        window.clearTimeout(exploreTransitionTimer.current)
      }
    }
  }, [])

  const handleInspiredClick = () => {
    // Prevent repeated clicks while the animation is playing.
    if (isInspiredTransitioning) return
    playSound('open')
    // Respect the user's reduced-motion preference.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onNavigate('inspired')
      return
    }

    setIsInspiredTransitioning(true)

    inspiredTransitionTimer.current = window.setTimeout(() => {
      onNavigate('inspired')
    }, 950)
  }

  const handleExploreClick = () => {
    if (isExploreTransitioning) return
    playSound('open')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onNavigate('explore')
      return
    }

    setIsExploreTransitioning(true)

    exploreTransitionTimer.current = window.setTimeout(() => {
      onNavigate('explore')
    }, 550)
  }
  const fullTitle = `${t.title}\n${t.titleSecondLine}`
  const [displayedTitle, setDisplayedTitle] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [loadedProjectImages, setLoadedProjectImages] = useState<Set<string>>(
    new Set(),
  )
  useEffect(() => {
    const typingSpeed = isDeleting ? 45 : 90
    const pauseBeforeDeleting = 1600
    const pauseBeforeTyping = 400

    if (!isDeleting && displayedTitle === fullTitle) {
      const timer = window.setTimeout(() => {
        setIsDeleting(true)
      }, pauseBeforeDeleting)

      return () => window.clearTimeout(timer)
    }

    if (isDeleting && displayedTitle === '') {
      const timer = window.setTimeout(() => {
        setIsDeleting(false)
      }, pauseBeforeTyping)

      return () => window.clearTimeout(timer)
    }

    const timer = window.setTimeout(() => {
      if (isDeleting) {
        setDisplayedTitle((current) => current.slice(0, -1))
      } else {
        setDisplayedTitle(fullTitle.slice(0, displayedTitle.length + 1))
      }
    }, typingSpeed)

    return () => window.clearTimeout(timer)
  }, [displayedTitle, fullTitle, isDeleting])

  return (
    <section className="home-screen" aria-labelledby="home-title">
      <header className="home-header">
        <CosyLogo />
      </header>

      <section
        className="home-hero"
        style={{
          backgroundImage: `linear-gradient(110deg, rgba(26, 23, 27, 0.6), rgba(26, 23, 27, 0.08)), url(${homeContent.heroImage})`,
        }}
      >
        <div className="home-hero__content">
          <p className="eyebrow eyebrow--light">{t.eyebrow}</p>

          <h1 id="home-title" className="home-hero__title">
            {displayedTitle.split('\n').map((line, index) => (
              <span className="home-hero__title-line" key={index}>
                {line || '\u00A0'}
                {index === displayedTitle.split('\n').length - 1 && (
                  <span className="typewriter-cursor" aria-hidden="true" />
                )}
              </span>
            ))}
          </h1>

          <p className="home-hero__description">{t.description}</p>

          <StarButton
            className="button button--primary"
            type="button"
            onClick={() => {
              playSound('open')
              onNavigate('create-design')
            }}
          >
            {t.createDesign}
            <ArrowRight size={20} weight="bold" aria-hidden="true" />
          </StarButton>
        </div>
      </section>

      <section className="home-actions" aria-label={t.startDesigning}>
        <button
          className={`feature-card feature-card--inspired ${isInspiredTransitioning ? 'feature-card--transitioning' : ''
            }`}
          type="button"
          aria-label={t.openInspired}
          onClick={handleInspiredClick}
          disabled={isInspiredTransitioning}
        >
          <span className="feature-card__icon" aria-hidden="true">
            <Sparkle size={24} weight="fill" />
          </span>

          <h2>{t.inspiredTitle}</h2>
          <p>{t.inspiredDescription}</p>

          <span className="round-button" aria-hidden="true">
            <ArrowRight size={18} weight="bold" />
          </span>

          {/* Animated transition overlay */}
          <span className="inspired-transition" aria-hidden="true">
            <span className="inspired-transition__left">
              <span className="inspired-transition__card">
                <span className="inspired-transition__card-line" />
                <span className="inspired-transition__buttons" />
              </span>

              <span className="inspired-transition__post">
                <span className="inspired-transition__post-line" />
                <span className="inspired-transition__screen">
                  <span className="inspired-transition__icon">✦</span>
                </span>
                <span className="inspired-transition__numbers" />
                <span className="inspired-transition__numbers-line2" />
              </span>
            </span>

            <span className="inspired-transition__right">
              <span className="inspired-transition__label">
                {t.inspiredTitle}
              </span>

              <svg
                className="inspired-transition__arrow"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 451.846 451.847"
              >
                <path
                  d="M345.441 248.292L151.154 442.573c-12.359 12.365-32.397 12.365-44.75 0-12.354-12.354-12.354-32.391 0-44.744L278.318 225.92 106.409 54.017c-12.354-12.359-12.354-32.394 0-44.748 12.354-12.359 32.391-12.359 44.75 0l194.287 194.284c6.177 6.18 9.262 14.271 9.262 22.366 0 8.099-3.091 16.196-9.267 22.373z"
                  fill="currentColor"
                />
              </svg>
            </span>
          </span>
        </button>

        <button
          className={`feature-card feature-card--explore${isExploreTransitioning ? ' feature-card--explore-transitioning' : ''}`}
          type="button"
          onClick={handleExploreClick}
          aria-label={t.exploreFurniture}
        >
          <span className="feature-card__icon" aria-hidden="true">
            <Armchair size={24} weight="regular" />
          </span>

          <h2>{t.exploreFurniture}</h2>
          <p>{t.exploreFurnitureDescription}</p>

          <span className="round-button round-button--dark" aria-hidden="true">
            <ArrowRight size={18} weight="bold" />
          </span>
        </button>
      </section>

      <section className="continue-section" aria-labelledby="continue-title">
        <div className="section-heading">
          <h2 id="continue-title">{t.continueDesigning}</h2>

          <button
            className="text-button"
            type="button"
            onClick={() => {
              playSound('open')
              onNavigate('projects')
            }}
          >
            {t.seeAll}
            <ArrowRight size={17} weight="bold" aria-hidden="true" />
          </button>
        </div>

        <div className="project-grid">
          {homeContent.projects.map((project, index) => {
            const isLoaded = loadedProjectImages.has(project.name)

            return (
              <article
                className={`project-card spotlight-card ${isLoaded ? 'project-card--loaded' : 'project-card--loading'
                  }`}
                key={project.name}
                style={{ '--spotlight-index': index } as React.CSSProperties}
              >
                <img
                  src={project.image}
                  alt=""
                  onLoad={() => {
                    setLoadedProjectImages((previous) => {
                      const next = new Set(previous)
                      next.add(project.name)
                      return next
                    })
                  }}
                  onError={() => {
                    setLoadedProjectImages((previous) => {
                      const next = new Set(previous)
                      next.add(project.name)
                      return next
                    })
                  }}
                />

                <div className="project-card__body">
                  <div>
                    <h3>{project.name}</h3>
                    <p>{project.detail}</p>
                  </div>

                  <button
                    className="small-round-button"
                    type="button"
                    aria-label={`${project.name} placeholder`}
                    onClick={() => {
                      playSound('open')
                      onNavigate('projects')
                    }}
                  >
                    <ArrowRight size={17} weight="bold" aria-hidden="true" />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </section>
  )
}