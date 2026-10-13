import { ArrowLeft, Wrench } from '@phosphor-icons/react'
import './PlaceholderScreen.css'
type PlaceholderScreenProps = { screen: string; onNavigateHome: () => void }
const screenDetails: Record<string, { title: string; message: string }> = {
  projects: { title: 'Projects', message: 'Project creation and saved designs will be implemented in the next COSY milestone.' },
  explore: { title: 'Explore', message: 'Furniture discovery will be implemented after the Home foundation is approved.' },
  settings: { title: 'Settings', message: 'Application preferences will be implemented in a later milestone.' },
}
export function PlaceholderScreen({ screen, onNavigateHome }: PlaceholderScreenProps) {
  const detail = screenDetails[screen] ?? screenDetails.projects
  return <section className="placeholder-screen" aria-labelledby="placeholder-title"><div className="placeholder-card"><span className="placeholder-icon" aria-hidden="true"><Wrench size={30} weight="regular" /></span><p className="eyebrow">COSY foundation</p><h1 id="placeholder-title">{detail.title}</h1><p>{detail.message}</p><button type="button" onClick={onNavigateHome}><ArrowLeft size={18} weight="bold" aria-hidden="true" />Back to Home</button></div></section>
}
