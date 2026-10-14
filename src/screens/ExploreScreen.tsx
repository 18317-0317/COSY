import { ArrowRight, MagnifyingGlass } from '@phosphor-icons/react'
import { useState } from 'react'
import { popularFurniture, roomCollections, styleCollections } from '../data/sampleContent'
import './ExploreScreen.css'

export function ExploreScreen() {
  const [message, setMessage] = useState('')
  const showUpcoming = (label: string) => setMessage(`${label} browsing will be available in a later milestone.`)
  return <section className="screen-page explore-screen" aria-labelledby="explore-title">
    <header className="screen-intro"><p className="screen-eyebrow">Find your pieces</p><h1 id="explore-title">Explore Furniture</h1></header>
    <label className="search-field"><MagnifyingGlass size={20} aria-hidden="true" /><input type="search" placeholder="Search furniture, style or room" onChange={() => setMessage('Search will be connected to the furniture catalogue in a later milestone.')} /></label>
    <p className="screen-status" aria-live="polite">{message}</p>
    <section className="discover-section" aria-labelledby="shop-room-title"><h2 id="shop-room-title">Shop by room</h2><div className="room-scroll">{roomCollections.map((room) => <button className="room-tile" type="button" key={room.label} onClick={() => showUpcoming(room.label)} style={{ backgroundImage: `linear-gradient(0deg, rgba(20, 17, 22, .58), transparent 68%), url(${room.image})` }}><span>{room.label}</span></button>)}</div></section>
    <section className="discover-section" aria-labelledby="style-title"><h2 id="style-title">Explore by style</h2><div className="style-list">{styleCollections.map((style) => <button type="button" key={style} onClick={() => showUpcoming(style)}>{style}<ArrowRight size={14} aria-hidden="true" /></button>)}</div></section>
    <section className="discover-section popular-section" aria-labelledby="popular-title"><div className="section-heading"><h2 id="popular-title">Popular furniture</h2><button className="text-button" type="button" onClick={() => showUpcoming('The furniture catalogue')}>View all</button></div><div className="popular-grid">{popularFurniture.map((item) => <button type="button" className="popular-card" key={item.name} onClick={() => showUpcoming(item.name)}><img src={item.image} alt="" /><span>{item.name}</span></button>)}</div></section>
  </section>
}
