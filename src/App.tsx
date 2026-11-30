import SplashScreen from "./screens/SplashScreen";
import { lazy, Suspense, useEffect, useState } from 'react'
import {
  BottomNavigation,
  type NavigationItem,
} from './components/BottomNavigation'
import { ExploreScreen } from './screens/ExploreScreen'
import { HomeScreen } from './screens/HomeScreen'
import { ProjectsScreen } from './screens/ProjectsScreen'
import { SettingsScreen } from './screens/SettingsScreen'
import { FaqScreen } from './screens/FAQScreen'
import InspiredForYouScreen from './screens/InspiredForYouScreen'
import { CreateDesignScreen } from './screens/CreateDesignScreen'
import { RoomCollectionScreen } from './screens/RoomCollectionScreen'
import { FurnitureCategoryScreen } from './screens/FurnitureCategoryScreen'
import { ProductDetailsScreen } from './screens/ProductDetailsScreen'
import { SelectProjectScreen } from './screens/SelectProjectScreen'
import { ProjectDetailsScreen } from './screens/ProjectDetailsScreen'
import type { CatalogProduct } from './data/furnitureCatalog'
import { ProjectJourneyScreen } from './screens/ProjectJourneyScreen'
import './App.css'
import { playSound } from './services/soundManager'
import {
  getInitialLanguage,
  getTranslations,
  LANGUAGE_STORAGE_KEY,
  type Language,
} from './i18n/language'




const PlacementScreen = lazy(() =>
  import('./screens/PlacementScreen').then((module) => ({
    default: module.PlacementScreen,
  })),
)

function getNavigationItems(language: Language): NavigationItem[] {
  const t = getTranslations(language)

  return [
    { id: 'home', label: t.nav.home },
    { id: 'projects', label: t.nav.projects },
    { id: 'explore', label: t.nav.explore },
    { id: 'settings', label: t.nav.settings },
  ]
}

export type CreatedProject = {
  id: string
  name: string
  roomType: string
  length: number
  width: number
  height: number
  styles: string[]
  createdAt: string
  furnitureIds: string[]
}

type ProjectChanges = {
  name: string
  roomType: string
  length: number
  width: number
  height: number
  styles: string[]
}

type Theme = 'light' | 'dark'

const THEME_STORAGE_KEY = 'cosy-theme'
const STORAGE_KEY = 'cosy-created-projects'

function loadTheme(): Theme {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark'
      ? 'dark'
      : 'light'
  } catch {
    return 'light'
  }
}

function loadCreatedProjects(): CreatedProject[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)

    if (!saved) {
      return []
    }

    const parsed: unknown = JSON.parse(saved)

    if (!Array.isArray(parsed)) {
      return []
    }

    return parsed.map((project) => {
      if (typeof project !== 'object' || project === null) {
        return project
      }

      const savedProject = project as Partial<CreatedProject>

      return {
        ...savedProject,
        furnitureIds: Array.isArray(savedProject.furnitureIds)
          ? savedProject.furnitureIds
          : [],
      }
    }) as CreatedProject[]
  } catch {
    return []
  }
}

function App() {
  const [activeScreen, setActiveScreen] = useState('home')
  const [language, setLanguage] = useState<Language>(getInitialLanguage)
  const [theme, setTheme] = useState<Theme>(loadTheme);
  const [showSplash, setShowSplash] = useState(true);
  useEffect(() => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
    } catch {
      // Language selection still works for this session.
    }
  }, [language])
  useEffect(() => {
    const splashTimer = window.setTimeout(() => {
      setShowSplash(false);
    }, 1800);

    return () => {
      window.clearTimeout(splashTimer);
    };
  }, []);
  const navigationItems = getNavigationItems(language)

  // Handle page transitions triggered by the bottom navigation.

  function handleNavigation(screen: string) {
    // Avoid replaying the sound or transition on the current page.
    if (screen === activeScreen) return

    // Play a subtle selection sound.
    playSound('select')

    // Respect reduced-motion preferences.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActiveScreen(screen)
      return
    }

    // Check whether the browser supports View Transitions.
    const startViewTransition = (
      document as Document & {
        startViewTransition?: (callback: () => void) => unknown
      }
    ).startViewTransition

    if (!startViewTransition) {
      setActiveScreen(screen)
      return
    }

    startViewTransition.call(document, () => {
      setActiveScreen(screen)
    })
  }




  useEffect(() => {
    document.documentElement.dataset.theme = theme

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // The theme still works for this session if storage is unavailable.
    }
  }, [theme])

  const [createdProjects, setCreatedProjects] =
    useState<CreatedProject[]>(loadCreatedProjects)

  const [projectToEdit, setProjectToEdit] =
    useState<CreatedProject | null>(null)

  const [projectToView, setProjectToView] =
    useState<CreatedProject | null>(null)

  const [selectedRoom, setSelectedRoom] = useState('Bedroom')
  const [selectedCategory, setSelectedCategory] = useState('Beds')
  const [placementModelPath, setPlacementModelPath] = useState<string | undefined>(
    undefined,
  )
  const [selectedProductName, setSelectedProductName] = useState('')
  const [productDetailsReturnScreen, setProductDetailsReturnScreen] =
    useState('furniture-category')

  const [productToAdd, setProductToAdd] =
    useState<CatalogProduct | null>(null)

  function saveProjects(updatedProjects: CreatedProject[]): boolean {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProjects))
      return true
    } catch {
      window.alert(
        'Your changes could not be saved in this browser. Please check your browser storage settings.',
      )
      return false
    }
  }

  function handleCreateProject(project: ProjectChanges) {
    const newProject: CreatedProject = {
      ...project,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      furnitureIds: [],
    }

    const updatedProjects = [newProject, ...createdProjects]

    if (!saveProjects(updatedProjects)) {
      return
    }

    setCreatedProjects(updatedProjects)
    setProjectToEdit(null)

    // If furniture is waiting to be added, return to project selection.
    setActiveScreen(productToAdd ? 'select-project' : 'projects')
  }

  function handleDeleteProject(project: CreatedProject) {
    const updatedProjects = createdProjects.filter(
      (item) => item.id !== project.id,
    )

    if (!saveProjects(updatedProjects)) {
      return
    }

    setCreatedProjects(updatedProjects)
  }

  function handleClearLocalProjects(): boolean {
    try {
      localStorage.removeItem(STORAGE_KEY)
      setCreatedProjects([])
      setProjectToEdit(null)
      setProjectToView(null)
      return true
    } catch {
      window.alert(
        'Your projects could not be cleared. Please check your browser storage settings.',
      )
      return false
    }
  }

  function handleStartEditing(project: CreatedProject) {
    setProjectToEdit(project)
    setActiveScreen('edit-design')
  }

  function handleUpdateProject(
    originalProject: CreatedProject,
    changes: ProjectChanges,
  ) {
    const updatedProjects = createdProjects.map((project) =>
      project.id === originalProject.id
        ? { ...project, ...changes }
        : project,
    )

    if (!saveProjects(updatedProjects)) {
      return
    }

    setCreatedProjects(updatedProjects)
    setProjectToEdit(null)
    setActiveScreen('projects')
  }

  function handleCancelEditing() {
    setProjectToEdit(null)
    setActiveScreen('projects')
  }

  function handleViewProject(project: CreatedProject) {
    setProjectToView(project)
    setActiveScreen('project-details')
  }

  function handleRemoveFurnitureFromProject(productId: string) {
    if (!projectToView) {
      return
    }

    const updatedProjects = createdProjects.map((project) =>
      project.id === projectToView.id
        ? {
          ...project,
          furnitureIds: project.furnitureIds.filter(
            (id) => id !== productId,
          ),
        }
        : project,
    )

    if (!saveProjects(updatedProjects)) {
      return
    }

    setCreatedProjects(updatedProjects)

    const updatedViewedProject = updatedProjects.find(
      (project) => project.id === projectToView.id,
    )

    setProjectToView(updatedViewedProject ?? null)
  }

  function handleSelectRoom(room: string) {
    setSelectedRoom(room)
    setActiveScreen('room-collection')
  }

  function handleSelectCategory(category: string, room: string) {
    setSelectedRoom(room)
    setSelectedCategory(category)
    setActiveScreen('furniture-category')
  }
  function handleSelectGlobalCategory(category: string) {
    setSelectedRoom('')
    setSelectedCategory(category)
    setActiveScreen('furniture-category')
  }
  function handleSelectFurniture(
    name: string,
    returnScreen = 'furniture-category',
  ) {
    setSelectedProductName(name)
    setProductDetailsReturnScreen(returnScreen)
    setActiveScreen('product-details')
  }

  function handleSelectSimilarFurniture(name: string) {
    setSelectedProductName(name)
  }

  function handleAddProductToProject(product: CatalogProduct) {
    setProductToAdd(product)
    setActiveScreen('select-project')
  }

  function handleChooseProject(project: CreatedProject) {
    if (!productToAdd) {
      window.alert('Please select a furniture item first.')
      setActiveScreen('projects')
      return
    }

    if (project.furnitureIds.includes(productToAdd.id)) {
      window.alert(
        `${productToAdd.name} is already in "${project.name}". Each furniture item can only be added once to a project.`,
      )
      return
    }

    const updatedProjects = createdProjects.map((item) =>
      item.id === project.id
        ? {
          ...item,
          furnitureIds: [
            ...item.furnitureIds,
            productToAdd.id,
          ],
        }
        : item,
    )

    // Save before showing success or changing screens.
    if (!saveProjects(updatedProjects)) {
      return
    }

    setCreatedProjects(updatedProjects)
    setProductToAdd(null)

    window.alert(
      `${productToAdd.name} was added to "${project.name}".`,
    )

    setActiveScreen('projects')
  }

  function handleStartCreatingFromSelection() {
    setProjectToEdit(null)
    setActiveScreen('create-design')
  }

  if (showSplash) {
    return <SplashScreen theme={theme} />;
  }

  return (
    <div className="app-shell">
      <main className="app-content">
        {activeScreen === 'home' && (
          <HomeScreen
            onNavigate={setActiveScreen}
            language={language}
          />
        )}

        {activeScreen === 'projects' && (
          <ProjectsScreen
            onTryPlacement={() => setActiveScreen('placement')}
            onCreateNewDesign={() => {
              setProjectToEdit(null)
              setActiveScreen('create-design')
            }}
            onEditProject={handleStartEditing}
            onDeleteProject={handleDeleteProject}
            onViewProject={handleViewProject}
            createdProjects={createdProjects}
            language={language}
          />
        )}

        {activeScreen === 'project-details' && projectToView && (
          <ProjectDetailsScreen
            project={projectToView}
            onBack={() => setActiveScreen('projects')}
            onRemoveFurniture={handleRemoveFurnitureFromProject}
          />
        )}

        {activeScreen === 'explore' && (
          <ExploreScreen
            onSelectRoom={handleSelectRoom}
            onSelectCategory={handleSelectGlobalCategory}
            onAddToARView={(modelPath) => {
              setPlacementModelPath(modelPath)
              setActiveScreen('placement')
            }}
            language={language}
          />
        )}

        {activeScreen === 'room-collection' && (
          <RoomCollectionScreen
            room={selectedRoom}
            onBack={() => setActiveScreen('explore')}
            onSelectCategory={handleSelectCategory}
            onSelectFurniture={(name) =>
              handleSelectFurniture(name, 'room-collection')
            }
          />
        )}

        {activeScreen === 'furniture-category' && (
          <FurnitureCategoryScreen
            room={selectedRoom}
            category={selectedCategory}
            onBack={() =>
              setActiveScreen(selectedRoom ? 'room-collection' : 'explore')
            }
            onSelectFurniture={handleSelectFurniture}
          />
        )}

        {activeScreen === 'product-details' && (
          <ProductDetailsScreen
            productName={selectedProductName}
            onBack={() => setActiveScreen(productDetailsReturnScreen)}
            onAddToProject={handleAddProductToProject}
            onSelectSimilar={handleSelectSimilarFurniture}
          />
        )}

        {activeScreen === 'select-project' && productToAdd && (
          <SelectProjectScreen
            projects={createdProjects}
            productName={productToAdd.name}
            onBack={() => setActiveScreen('product-details')}
            onSelectProject={handleChooseProject}
            onCreateProject={handleStartCreatingFromSelection}
          />
        )}

        {activeScreen === 'settings' && (
          <SettingsScreen
            onOpenFAQ={() => {
              playSound('open')
              setActiveScreen('faq')
            }}
            onOpenProjectJourney={() => {
              setActiveScreen('project-journey')
            }}
            theme={theme}
            onChangeTheme={setTheme}
            language={language}
            onChangeLanguage={setLanguage}
            onClearLocalProjects={handleClearLocalProjects}
          />
        )}
        {activeScreen === 'project-journey' && (
          <ProjectJourneyScreen
            theme={theme}
            onBack={() => {
              playSound('close')
              setActiveScreen('settings')
            }}
          />
        )}
        {activeScreen === 'faq' && (
          <FaqScreen
            onBack={() => {
              playSound('close')
              setActiveScreen('settings')
            }}
            language={language}
          />
        )}

        {activeScreen === 'inspired' && (
          <InspiredForYouScreen
            onBack={() => setActiveScreen('home')}
          />
        )}

        {activeScreen === 'create-design' && (
          <CreateDesignScreen
            onBack={() =>
              setActiveScreen(
                productToAdd ? 'select-project' : 'home',
              )
            }
            onCreateProject={handleCreateProject}
          />
        )}

        {activeScreen === 'edit-design' && projectToEdit && (
          <CreateDesignScreen
            onBack={handleCancelEditing}
            onCreateProject={handleCreateProject}
            projectToEdit={projectToEdit}
            onUpdateProject={handleUpdateProject}
          />
        )}

        {activeScreen === 'placement' && (
          <Suspense fallback={null}>
            <PlacementScreen
              modelPath={placementModelPath}
              onExit={() => {
                setActiveScreen('explore')
                setPlacementModelPath(undefined)
              }}
            />
          </Suspense>
        )}
      </main>

      {activeScreen !== 'placement' &&
        activeScreen !== 'faq' &&
        activeScreen !== 'project-journey' &&
        activeScreen !== 'inspired' &&
        activeScreen !== 'create-design' &&
        activeScreen !== 'edit-design' &&
        activeScreen !== 'room-collection' &&
        activeScreen !== 'furniture-category' &&
        activeScreen !== 'product-details' &&
        activeScreen !== 'select-project' &&
        activeScreen !== 'project-details' && (
          <BottomNavigation
            activeItem={activeScreen}
            items={navigationItems}
            onNavigate={handleNavigation}
          />
        )}
    </div>
  )
}

export default App
