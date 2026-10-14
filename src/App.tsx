import { lazy, Suspense, useState } from 'react'
import { BottomNavigation, type NavigationItem } from './components/BottomNavigation'
import { ExploreScreen } from './screens/ExploreScreen'
import { HomeScreen } from './screens/HomeScreen'
import { ProjectsScreen } from './screens/ProjectsScreen'
import { SettingsScreen } from './screens/SettingsScreen'
import './App.css'

const PlacementScreen = lazy(() => import('./screens/PlacementScreen').then((module) => ({ default: module.PlacementScreen })))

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
        {activeScreen === 'home' && <HomeScreen onNavigate={setActiveScreen} />}
        {activeScreen === 'projects' && <ProjectsScreen onTryPlacement={() => setActiveScreen('placement')} />}
        {activeScreen === 'explore' && <ExploreScreen />}
        {activeScreen === 'settings' && <SettingsScreen />}
        {activeScreen === 'placement' && <Suspense fallback={null}><PlacementScreen onExit={() => setActiveScreen('projects')} /></Suspense>}
      </main>
      {activeScreen !== 'placement' && <BottomNavigation activeItem={activeScreen} items={navigationItems} onNavigate={setActiveScreen} />}
    </div>
  )
}

export default App
