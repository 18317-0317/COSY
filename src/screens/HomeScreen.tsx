import { ArrowRight, Armchair, Sparkle } from '@phosphor-icons/react'
import { CosyLogo } from '../components/CosyLogo'
import { homeContent } from '../data/homeContent'
import './HomeScreen.css'

type HomeScreenProps = { onNavigate: (screen: string) => void }

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  return <section className="home-screen" aria-labelledby="home-title">
    <header className="home-header"><CosyLogo /></header>
    <section className="home-hero" style={{ backgroundImage: `linear-gradient(110deg, rgba(26, 23, 27, 0.6), rgba(26, 23, 27, 0.08)), url(${homeContent.heroImage})` }}>
      <div className="home-hero__content"><p className="eyebrow eyebrow--light">Your space, reimagined</p><h1 id="home-title">Let’s design<br />your space.</h1><p className="home-hero__description">Create, explore and visualize an interior that feels like you.</p><button className="button button--primary" type="button" onClick={() => onNavigate('projects')}>Create New Design <ArrowRight size={20} weight="bold" aria-hidden="true" /></button></div>
    </section>
    <section className="home-actions" aria-label="Start designing">
      <article className="feature-card feature-card--inspired"><span className="feature-card__icon" aria-hidden="true"><Sparkle size={24} weight="fill" /></span><h2>Inspired for You</h2><p>Get design recommendations based on your style.</p><button className="round-button" type="button" aria-label="Open recommendations placeholder" onClick={() => onNavigate('projects')}><ArrowRight size={18} weight="bold" aria-hidden="true" /></button></article>
      <article className="feature-card feature-card--explore"><span className="feature-card__icon" aria-hidden="true"><Armchair size={24} weight="regular" /></span><h2>Explore<br />Furniture</h2><p>Discover pieces for every room and style.</p><button className="round-button round-button--dark" type="button" aria-label="Explore furniture" onClick={() => onNavigate('explore')}><ArrowRight size={18} weight="bold" aria-hidden="true" /></button></article>
    </section>
    <section className="continue-section" aria-labelledby="continue-title"><div className="section-heading"><h2 id="continue-title">Continue designing</h2><button className="text-button" type="button" onClick={() => onNavigate('projects')}>See all <ArrowRight size={17} weight="bold" aria-hidden="true" /></button></div><div className="project-grid">
      {homeContent.projects.map((project) => <article className="project-card" key={project.name}><img src={project.image} alt="" /><div className="project-card__body"><div><h3>{project.name}</h3><p>{project.detail}</p></div><button className="small-round-button" type="button" aria-label={`Open ${project.name} placeholder`} onClick={() => onNavigate('projects')}><ArrowRight size={17} weight="bold" aria-hidden="true" /></button></div></article>)}
    </div></section>
  </section>
}
