import { useState } from 'react'
import { BottomNavigation, type NavigationItem } from './components/BottomNavigation'
import { HomeScreen } from './screens/HomeScreen'
import { PlaceholderScreen } from './screens/PlaceholderScreen'
import './App.css'

const navigationItems: NavigationItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'explore', label: 'Explore' },
  { id: 'settings', label: 'Settings' },
]

function App() {
  const [activeScreen, setActiveScreen] = useState('home')
  return (
    <div className="app-shell">
      <main className="app-content">
        {activeScreen === 'home' ? <HomeScreen onNavigate={setActiveScreen} /> : <PlaceholderScreen screen={activeScreen} onNavigateHome={() => setActiveScreen('home')} />}
      </main>
      <BottomNavigation activeItem={activeScreen} items={navigationItems} onNavigate={setActiveScreen} />
    </div>
  )
}

export default App
