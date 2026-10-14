import { ArrowRight, Hand, Plus } from '@phosphor-icons/react'
import { sampleProjects } from '../data/sampleContent'
import './ProjectsScreen.css'

type ProjectsScreenProps = { onTryPlacement: () => void }
export function ProjectsScreen({ onTryPlacement }: ProjectsScreenProps) {
  return <section className="screen-page projects-screen" aria-labelledby="projects-title">
    <header className="screen-intro screen-intro--action"><div><p className="screen-eyebrow">Your spaces</p><h1 id="projects-title">My Projects</h1><p>Return to a room and continue shaping your ideas.</p></div><button className="header-action" type="button" aria-label="Create a new design in a later milestone"><Plus size={26} weight="regular" /></button></header>
    <p className="sample-note" role="note">Sample projects shown for this prototype. They are not saved to this device yet.</p>
    <button className="gesture-placement-entry" type="button" onClick={onTryPlacement}><Hand size={20} weight="regular" aria-hidden="true" />Try Gesture Placement <ArrowRight size={18} weight="bold" aria-hidden="true" /></button>
    <div className="projects-list">
      {sampleProjects.map((project) => <article className="large-project-card" key={project.name}><div className="large-project-card__image"><img src={project.image} alt="" /><span>Sample · In progress</span></div><div className="large-project-card__body"><div><h2>{project.name}</h2><p>{project.detail}</p></div><button type="button" className="project-open-button" aria-label={`Try placement with ${project.name}`} onClick={onTryPlacement}><ArrowRight size={21} weight="bold" /></button></div></article>)}
    </div>
  </section>
}
