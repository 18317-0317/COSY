
import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkle,
} from '@phosphor-icons/react'
import type { CreatedProject } from '../App'
import { playSound } from '../services/soundManager'
import { StarButton } from '../components/StarButton'
import './CreateDesignScreen.css'

type ProjectForm = {
  name: string
  roomType: string
  length: number
  width: number
  height: number
  styles: string[]
}

type CreateDesignScreenProps = {
  onBack: () => void
  onCreateProject: (project: ProjectForm) => void
  projectToEdit?: CreatedProject | null
  onUpdateProject?: (
    project: CreatedProject,
    changes: ProjectForm,
  ) => void
}

const rooms = [
  {
    id: 'Bedroom',
    label: 'Bedroom',
    image: '/images/inspired/japandi-bedroom-1.png',
  },
  {
    id: 'Living Room',
    label: 'Living Room',
    image: '/images/rooms/living-room.png',
  },
  {
    id: 'Kitchen',
    label: 'Kitchen',
    image: '/images/rooms/kitchen.png',
  },
  {
    id: 'Dining Room',
    label: 'Dining Room',
    image: '/images/rooms/dining-room.png',
  },
  {
    id: 'Office',
    label: 'Office',
    image: '/images/rooms/office.png',
  },
]

const styles = [
  {
    id: 'warm-japandi',
    name: 'Warm Japandi',
    description: 'Warm & natural',
    image: '/images/inspired/japandi-bedroom-1.png',
  },
  {
    id: 'modern-minimalist',
    name: 'Modern Minimalist',
    description: 'Clean & refined',
    image: '/images/inspired/minimalist-bedroom-1.png',
  },
  {
    id: 'mid-century-modern',
    name: 'Mid-Century Modern',
    description: 'Retro & expressive',
    image: '/images/inspired/midcentury-bedroom-1.png',
  },
  {
    id: 'organic-bohemian',
    name: 'Organic Bohemian',
    description: 'Relaxed & textured',
    image: '/images/inspired/bohemian-bedroom-1.png',
  },
]

export function CreateDesignScreen({
  onBack,
  onCreateProject,
  projectToEdit = null,
  onUpdateProject,
}: CreateDesignScreenProps) {
  const isEditing = projectToEdit !== null

  const [step, setStep] = useState(1)
  const [roomType, setRoomType] = useState('Bedroom')
  const [roomName, setRoomName] = useState('My Bedroom')
  const [length, setLength] = useState('4.0')
  const [width, setWidth] = useState('3.5')
  const [height, setHeight] = useState('2.8')
  const [selectedStyles, setSelectedStyles] = useState<string[]>([
    'warm-japandi',
  ])
  const [roomImageErrors, setRoomImageErrors] = useState<string[]>([])

  useEffect(() => {
    if (projectToEdit) {
      setStep(1)
      setRoomType(projectToEdit.roomType)
      setRoomName(projectToEdit.name)
      setLength(String(projectToEdit.length))
      setWidth(String(projectToEdit.width))
      setHeight(String(projectToEdit.height))
      setSelectedStyles([...projectToEdit.styles])
    } else {
      setStep(1)
      setRoomType('Bedroom')
      setRoomName('My Bedroom')
      setLength('4.0')
      setWidth('3.5')
      setHeight('2.8')
      setSelectedStyles(['warm-japandi'])
    }

    setRoomImageErrors([])
  }, [projectToEdit])

  function selectRoom(room: string) {
    if (roomType !== room) {
      playSound('select')
    }

    setRoomType(room)

    if (!isEditing || roomName === `My ${roomType}`) {
      setRoomName(`My ${room}`)
    }
  }

  function toggleStyle(styleId: string) {
    setSelectedStyles((current) => {
      if (current.includes(styleId)) {
        playSound('select')
        return current.filter((id) => id !== styleId)
      }

      if (current.length >= 2) {
        playSound('blocked')
        return current
      }

      playSound('select')
      return [...current, styleId]
    })
  }

  function continueToNextStep() {
    if (step === 1) {
      playSound('open')
      setStep(2)
      return
    }

    if (step === 2) {
      const roomLength = Number(length)
      const roomWidth = Number(width)
      const ceilingHeight = Number(height)

      if (
        !roomName.trim() ||
        !Number.isFinite(roomLength) ||
        !Number.isFinite(roomWidth) ||
        !Number.isFinite(ceilingHeight) ||
        roomLength <= 0 ||
        roomWidth <= 0 ||
        ceilingHeight <= 0 ||
        roomLength > 100 ||
        roomWidth > 100 ||
        ceilingHeight > 20
      ) {
        playSound('error')

        window.alert(
          'Please enter a project name and valid room measurements.',
        )
        return
      }

      playSound('open')
      setStep(3)
    }
  }

  function saveProject() {
    if (selectedStyles.length === 0) {
      playSound('error')
      window.alert('Please choose at least one design style.')
      return
    }

    const changes: ProjectForm = {
      name: roomName.trim(),
      roomType,
      length: Number(length),
      width: Number(width),
      height: Number(height),
      styles: selectedStyles,
    }

    if (isEditing && projectToEdit && onUpdateProject) {
      onUpdateProject(projectToEdit, changes)
      playSound('success')
      return
    }

    onCreateProject(changes)
    playSound('success')
  }

  function handleBack() {
    playSound('close')

    if (step > 1) {
      setStep((current) => current - 1)
      return
    }

    onBack()
  }

  return (
    <main className="create-design-screen">
      <header className="create-design-header">
        <button
          className="create-design-back"
          type="button"
          onClick={handleBack}
          aria-label={step === 1 ? 'Go back' : 'Previous step'}
        >
          <ArrowLeft size={21} weight="regular" />
        </button>

        <span>{isEditing ? 'Edit your design' : 'Create a design'}</span>
        <span className="create-design-header-spacer" />
      </header>

      <div className="create-design-progress">
        {String(step).padStart(2, '0')} / 03
      </div>

      {step === 1 && (
        <section className="create-design-step">
          <h1>Choose a room</h1>
          <p className="create-design-subtitle">
            What would you like to design?
          </p>

          <div className="create-room-grid">
            {rooms.map((room) => {
              const selected = roomType === room.id
              const hasImageError = roomImageErrors.includes(room.id)

              return (
                <button
                  key={room.id}
                  type="button"
                  className={`create-room-card${selected ? ' is-selected' : ''}`}
                  onClick={() => selectRoom(room.id)}
                  aria-pressed={selected}
                >
                  {room.image && !hasImageError ? (
                    <img
                      src={room.image}
                      alt=""
                      onError={() =>
                        setRoomImageErrors((current) =>
                          current.includes(room.id)
                            ? current
                            : [...current, room.id],
                        )
                      }
                    />
                  ) : (
                    <div className="create-card-placeholder">
                      {room.label}
                    </div>
                  )}

                  <span className="create-room-card-label">
                    {room.label}
                  </span>

                  {selected && (
                    <span className="create-selection-check">
                      <Check size={15} weight="bold" />
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </section>
      )}

      {step === 2 && (
        <section className="create-design-step">
          <h1>Room setup</h1>
          <p className="create-design-subtitle">
            Add your room measurements for a more accurate visualization.
          </p>

          <div className="create-design-fields">
            <label className="create-field create-field-full">
              <span>Room name</span>
              <input
                value={roomName}
                onChange={(event) => setRoomName(event.target.value)}
                placeholder="My Bedroom"
                maxLength={60}
                required
              />
            </label>

            <div className="create-measurement-grid">
              <label className="create-field">
                <span>Room length</span>
                <div className="create-measurement-input">
                  <input
                    type="number"
                    min="0.1"
                    max="100"
                    step="0.1"
                    value={length}
                    onChange={(event) => setLength(event.target.value)}
                    required
                  />
                  <span>m</span>
                </div>
              </label>

              <label className="create-field">
                <span>Room width</span>
                <div className="create-measurement-input">
                  <input
                    type="number"
                    min="0.1"
                    max="100"
                    step="0.1"
                    value={width}
                    onChange={(event) => setWidth(event.target.value)}
                    required
                  />
                  <span>m</span>
                </div>
              </label>
            </div>

            <label className="create-field create-field-full">
              <span>Ceiling height</span>
              <div className="create-measurement-input">
                <input
                  type="number"
                  min="0.1"
                  max="20"
                  step="0.1"
                  value={height}
                  onChange={(event) => setHeight(event.target.value)}
                  required
                />
                <span>m</span>
              </div>
            </label>
          </div>

          <button
            className="create-default-room"
            type="button"
            onClick={() => {
              playSound('select')
              setLength('4.0')
              setWidth('3.5')
              setHeight('2.8')
            }}
          >
            <span className="create-default-room-icon">▤</span>
            <span>
              <strong>Use default room</strong>
              <small>4.0 × 3.5 × 2.8 m</small>
            </span>
            <ArrowRight size={19} />
          </button>
        </section>
      )}

      {step === 3 && (
        <section className="create-design-step">
          <h1>Choose your style</h1>
          <p className="create-design-subtitle">
            Select one or two aesthetics that match your vision.
          </p>

          <div className="create-style-grid">
            {styles.map((style) => {
              const selected = selectedStyles.includes(style.id)

              return (
                <button
                  key={style.id}
                  type="button"
                  className={`create-style-card${selected ? ' is-selected' : ''}`}
                  onClick={() => toggleStyle(style.id)}
                  aria-pressed={selected}
                >
                  <img src={style.image} alt="" />

                  <span className="create-style-card-info">
                    <strong>{style.name}</strong>
                    <small>{style.description}</small>
                  </span>

                  {selected && (
                    <span className="create-selection-check">
                      <Check size={15} weight="bold" />
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          <div className="create-style-selection-note">
            <span>{selectedStyles.length} of 2 selected</span>
            <small>Choose up to two styles</small>
          </div>
        </section>
      )}

      <footer className="create-design-footer">
        {step < 3 ? (
          <StarButton
            className="create-design-continue"
            type="button"
            onClick={continueToNextStep}
          >
            Continue
          </StarButton>
        ) : (
          <StarButton
            className="create-design-continue"
            type="button"
            onClick={saveProject}
          >
            <Sparkle size={18} weight="fill" />
            {isEditing ? 'Save Changes' : 'Create My Design'}
          </StarButton>
        )}
      </footer>
    </main>
  )
}
