import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowDown } from '@phosphor-icons/react'
import './ProjectJourneyScreen.css'

type Theme = 'light' | 'dark'

interface ProjectJourneyScreenProps {
  theme: Theme
  onBack: () => void
}

const milestones = [
  {
    number: '01',
    title: 'The Beginning',
    subtitle: 'Where the idea started',
    description:
      'COSY began with an idea: making interior design exploration more intuitive and accessible. The project focuses on helping users visualise furniture and imagine how different pieces could fit into their living spaces.',
    tag: 'PROJECT CONCEPT',
    visual: 'concept',
    visualLabel: 'Concept & Ideas',
  },
  {
    number: '02',
    title: 'Research & Inspiration',
    subtitle: 'Understanding the experience',
    description:
      'The early design process explored interior design references, furniture arrangements and digital visualisation experiences. These explorations helped establish the direction and experience COSY aims to deliver.',
    tag: 'RESEARCH & EXPLORATION',
    visual: 'research',
    visualLabel: 'Moodboards & Inspiration',
  },
  {
    number: '03',
    title: 'Designing the Experience',
    subtitle: 'From ideas to interfaces',
    description:
      'The interface was shaped around a mobile-first experience. User flows, screen layouts, navigation and interaction patterns were developed to make exploring furniture and creating room designs feel straightforward.',
    tag: 'UI / UX DESIGN',
    visual: 'interface',
    visualLabel: 'Interface Design',
  },
  {
    number: '04',
    title: 'Building the COSY Identity',
    subtitle: 'Creating a visual language',
    description:
      'COSY developed its own visual identity through a calm purple palette, clean typography, rounded surfaces and a minimal interface. The design direction aims to feel welcoming, modern and consistent.',
    tag: 'VISUAL IDENTITY',
    visual: 'identity',
    visualLabel: 'Brand & Design System',
  },
  {
    number: '05',
    title: 'The Final Experience',
    subtitle: 'Bringing everything together',
    description:
      'The final experience brings together the visual interface, furniture exploration and room-design journey. COSY represents the outcome of an ongoing process of research, design decisions and creative development.',
    tag: 'THE COSY EXPERIENCE',
    visual: 'final',
    visualLabel: 'COSY Application',
  },
]




export function ProjectJourneyScreen({
  theme,
  onBack,
}: ProjectJourneyScreenProps) {

  const timelineRef = useRef<HTMLDivElement>(null)

  // Reset scroll position whenever this page opens
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [])

  // Reveal timeline milestones as they enter the viewport
  useEffect(() => {
    const timeline = timelineRef.current
    if (!timeline) return

    const milestoneElements =
      timeline.querySelectorAll<HTMLElement>('.journey-milestone')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        root: null,
        threshold: 0.15,
        rootMargin: '0px 0px -8% 0px',
      },
    )

    milestoneElements.forEach((milestone) => {
      observer.observe(milestone)
    })

    return () => observer.disconnect()
  }, [])

  return (

    <div
      className={`project-journey project-journey--${theme}`}
    >
      <header className="project-journey__topbar">
        <button
          className="project-journey__back"
          type="button"
          onClick={onBack}
          aria-label="Back to Settings"
        >
          <ArrowLeft size={21} weight="regular" />
          <span>Settings</span>
        </button>

        <span className="project-journey__top-label">
          PROJECT STORY
        </span>
      </header>

      <main className="project-journey__content">
        <section className="project-journey__hero">
          <span className="project-journey__eyebrow">
            THE STORY BEHIND THE PROJECT
          </span>

          <h1>
            THE MAKING
            <br />
            OF <span>COSY</span><span className="journey-heading__period">.</span>
          </h1>

          <p className="project-journey__hero-description">
            From an idea to an interactive space.
            Explore the design journey behind COSY.
          </p>

          <div className="project-journey__hero-meta">
            <span>DESIGN JOURNEY</span>
            <span>CREATIVE PROCESS</span>
            <span>FINAL YEAR PROJECT</span>
          </div>

          <div className="project-journey__hero-visual">
            <div className="project-journey__hero-orbit">
              <span className="orbit-circle orbit-circle--one" />
              <span className="orbit-circle orbit-circle--two" />
              <span className="orbit-circle orbit-circle--three" />

              <img
                src="/images/logo%20design-COSY-png.png"
                alt="COSY Logo"
                className="project-journey__hero-logo"
              />
            </div>

            <span className="project-journey__hero-caption">
              VISUALISE. STYLE. MAKE IT YOURS.
            </span>
          </div>

          <div className="project-journey__scroll-hint">
            <ArrowDown size={17} />
            <span>SCROLL TO EXPLORE</span>
          </div>
        </section>

        <section className="project-journey__timeline">
          <div className="project-journey__section-heading">
            <span>THE PROCESS</span>
            <h2>A JOURNEY OF IDEAS.</h2>
            <p>
              Every detail begins with an idea. Here is how
              the COSY experience took shape.
            </p>
          </div>

          <div
            className="project-journey__track"
            ref={timelineRef}
          >
            {milestones.map((milestone, index) => (
              <article
                className={`journey-milestone ${index % 2 === 1
                  ? 'journey-milestone--reverse'
                  : ''
                  }`}
                key={milestone.number}
              >
                <div className="journey-milestone__marker">
                  <span>{milestone.number}</span>
                </div>

                <div className="journey-milestone__content">
                  <div className="journey-milestone__copy">
                    <span className="journey-milestone__tag">
                      {milestone.tag}
                    </span>

                    <h3>{milestone.title}</h3>

                    <h4>{milestone.subtitle}</h4>

                    <p>{milestone.description}</p>
                  </div>

                  <div
                    className={`journey-milestone__visual journey-visual--${milestone.visual}`}
                    role="img"
                    aria-label={milestone.visualLabel}
                  >
                    <div className="journey-visual__number">
                      {milestone.number}
                    </div>

                    {milestone.visual === 'concept' && (
                      <div className="journey-visual__concept">
                        <span>IDEA</span>
                        <span className="concept-plus">+</span>
                        <span>SPACE</span>
                        <span className="concept-equals">=</span>
                        <strong>COSY</strong>
                      </div>
                    )}

                    {milestone.visual === 'research' && (
                      <div className="journey-visual__research">
                        <span className="research-card research-card--one">FORM</span>
                        <span className="research-card research-card--two">SPACE</span>
                        <span className="research-card research-card--three">STYLE</span>
                      </div>
                    )}

                    {milestone.visual === 'interface' && (
                      <div className="journey-visual__phone">
                        <div className="phone-top" />
                        <div className="phone-title">COSY</div>
                        <div className="phone-image" />
                        <div className="phone-lines" />
                        <div className="phone-button" />
                      </div>
                    )}

                    {milestone.visual === 'identity' && (
                      <div className="journey-visual__identity">
                        <strong>C</strong>
                        <div>
                          <span>9B5CF2</span>
                          <span>8D44F2</span>
                          <span>D9B504</span>
                        </div>
                      </div>
                    )}

                    {milestone.visual === 'final' && (
                      <div className="journey-visual__final">
                        <span>Visualise.</span>
                        <span>Style.</span>
                        <strong>Make It Yours.</strong>
                      </div>
                    )}

                    <span className="journey-visual__caption">
                      {milestone.visualLabel}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="project-journey__closing">
          <span>THE END OF THIS CHAPTER</span>
          <h2>THIS IS COSY.</h2>
          <p>
            A creative journey shaped by ideas, design
            and the desire to make spaces feel like home.
          </p>
          <button type="button" onClick={onBack}>
            <ArrowLeft size={18} />
            Back to Settings
          </button>
        </section>
      </main>
    </div>
  )
}
