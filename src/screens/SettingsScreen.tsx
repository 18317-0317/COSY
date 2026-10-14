import { Camera, CaretRight, GearSix, Globe, Hand, Info, Palette, Question, Trash } from '@phosphor-icons/react'
import { useState } from 'react'
import type { ReactNode } from 'react'
import './SettingsScreen.css'

type SettingRowProps = { icon: ReactNode; label: string; detail?: string; destructive?: boolean; onClick: () => void }
function SettingRow({ icon, label, detail, destructive, onClick }: SettingRowProps) { return <button className={`setting-row${destructive ? ' setting-row--destructive' : ''}`} type="button" onClick={onClick}><span className="setting-row__icon">{icon}</span><span className="setting-row__copy"><strong>{label}</strong>{detail && <small>{detail}</small>}</span><CaretRight size={20} aria-hidden="true" /></button> }

export function SettingsScreen() {
  const [message, setMessage] = useState('')
  const notify = (label: string) => setMessage(`${label} will be available in a later milestone.`)
  return <section className="screen-page settings-screen" aria-labelledby="settings-title">
    <header className="screen-intro"><p className="screen-eyebrow">Personalize your space</p><h1 id="settings-title">Settings</h1><p>Tune the app to the way you design.</p></header>
    <p className="screen-status" aria-live="polite">{message}</p>
    <section className="settings-group" aria-labelledby="preferences-title"><h2 id="preferences-title">App preferences</h2><SettingRow icon={<Globe size={21} />} label="Language" detail="English" onClick={() => notify('Language preferences')} /><SettingRow icon={<Palette size={21} />} label="Appearance" detail="Light" onClick={() => notify('Appearance preferences')} /></section>
    <section className="settings-group" aria-labelledby="camera-title"><h2 id="camera-title">AR & camera</h2><SettingRow icon={<Camera size={21} />} label="Camera Permission" detail="Not requested" onClick={() => notify('Camera settings')} /><SettingRow icon={<Hand size={21} />} label="Gesture Controls" detail="Not available yet" onClick={() => notify('Gesture controls')} /></section>
    <section className="settings-group" aria-labelledby="support-title"><h2 id="support-title">Help & support</h2><SettingRow icon={<Info size={21} />} label="How to Use" onClick={() => notify('Help & Support')} /><SettingRow icon={<Question size={21} />} label="FAQ" onClick={() => notify('FAQ')} /></section>
    <section className="settings-group" aria-labelledby="data-title"><h2 id="data-title">Data</h2><SettingRow icon={<Trash size={21} />} label="Clear Local Projects" destructive onClick={() => setMessage('There are no locally saved projects to clear yet.')} /></section>
    <section className="settings-group settings-group--about" aria-labelledby="about-title"><h2 id="about-title">About</h2><SettingRow icon={<GearSix size={21} />} label="Project Information" onClick={() => notify('Project information')} /></section>
  </section>
}
