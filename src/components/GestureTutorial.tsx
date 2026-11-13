import { useState } from 'react'
import { ArrowLeft, ArrowRight, Hand, X } from '@phosphor-icons/react'
import type { Language } from '../i18n/language'
import './GestureTutorial.css'

type GestureTutorialProps = {
  language: Language
  onClose: () => void
}

const tutorialContent = {
  en: {
    eyebrow: 'AR GESTURE GUIDE',
    title: 'Gesture Controls',
    description: 'Interact naturally with furniture in your space.',
    step: 'Step',
    of: 'of',
    previous: 'Previous',
    next: 'Next',
    gotIt: 'Got it',
    close: 'Close gesture tutorial',
    gestures: [
      {
        title: 'Pinch to Scale',
        instruction: 'Pinch or spread your thumb and index finger to adjust the furniture size.',
        image: '/images/gesture%20controls/pinch-scale.png',
        gesture: 'Pinch or spread your thumb and index finger',
      },

      {
        title: 'Scale Larger',
        instruction: 'Move both hands apart to make the furniture larger.',
        image: '/images/gesture%20controls/scale-larger.png',
        gesture: 'Both hands move apart',
      },
      {
        title: 'Scale Smaller',
        instruction: 'Move both hands closer together to make the furniture smaller.',
        image: '/images/gesture%20controls/scale-smaller.png',
        gesture: 'Both hands move closer',
      },
      {
        title: 'Rotate Furniture',
        instruction: 'Turn one open hand at the wrist to rotate the furniture.',
        image: '/images/gesture%20controls/rotate-furniture.png',
        gesture: 'Rotate one open hand',
      },
      {
        title: 'Lock Position',
        instruction: 'Show a thumbs-up gesture to lock the furniture in place.',
        image: '/images/gesture%20controls/lock-position.png',
        gesture: 'Thumbs up',
      },
      {
        title: 'Unlock Position',
        instruction: 'Show a thumbs-down gesture to unlock the furniture.',
        image: '/images/gesture%20controls/unlock-position.png',
        gesture: 'Thumbs down',
      },
    ],
  },
  'zh-CN': {
    eyebrow: 'AR 手势指南',
    title: '手势控制',
    description: '通过自然的手势与空间中的家具互动。',
    step: '第',
    of: '步，共',
    previous: '上一步',
    next: '下一步',
    gotIt: '我知道了',
    close: '关闭手势教程',
    gestures: [
      {
        title: '捏合缩放',
        instruction: '捏合或张开拇指与食指，调整家具的大小。',
        image: '/images/gesture%20controls/pinch-scale.png',
        gesture: '捏合或张开拇指与食指',
      },

      {
        title: '放大家具',
        instruction: '将双手向两侧分开，让家具变大。',
        image: '/images/gesture%20controls/scale-larger.png',
        gesture: '双手向外分开',
      },
      {
        title: '缩小家具',
        instruction: '将双手相互靠近，让家具变小。',
        image: '/images/gesture%20controls/scale-smaller.png',
        gesture: '双手相互靠近',
      },
      {
        title: '旋转家具',
        instruction: '转动一只张开的手腕来旋转家具。',
        image: '/images/gesture%20controls/rotate-furniture.png',
        gesture: '转动一只张开的手',
      },
      {
        title: '锁定位置',
        instruction: '做出竖起大拇指的手势，锁定家具位置。',
        image: '/images/gesture%20controls/lock-position.png',
        gesture: '竖起大拇指',
      },
      {
        title: '解锁位置',
        instruction: '做出大拇指朝下的手势，解锁家具位置。',
        image: '/images/gesture%20controls/unlock-position.png',
        gesture: '大拇指朝下',
      },
    ],
  },
  ms: {
    eyebrow: 'PANDUAN ISYARAT AR',
    title: 'Kawalan Isyarat',
    description: 'Kawal perabot dalam ruang anda menggunakan gerakan tangan.',
    step: 'Langkah',
    of: 'daripada',
    previous: 'Sebelumnya',
    next: 'Seterusnya',
    gotIt: 'Faham',
    close: 'Tutup tutorial isyarat',
    gestures: [
      {
        title: 'Zum dengan Cubitan',
        instruction: 'Rapatkan atau renggangkan ibu jari dan jari telunjuk untuk melaraskan saiz perabot.',
        image: '/images/gesture%20controls/pinch-scale.png',
        gesture: 'Cubit atau renggangkan ibu jari dan jari telunjuk',
      },

      {
        title: 'Besarkan Perabot',
        instruction: 'Jauhkan kedua-dua tangan untuk membesarkan perabot.',
        image: '/images/gesture%20controls/scale-larger.png',
        gesture: 'Kedua-dua tangan dijauhkan',
      },
      {
        title: 'Kecilkan Perabot',
        instruction: 'Rapatkan kedua-dua tangan untuk mengecilkan perabot.',
        image: '/images/gesture%20controls/scale-smaller.png',
        gesture: 'Kedua-dua tangan dirapatkan',
      },
      {
        title: 'Putar Perabot',
        instruction: 'Putarkan satu tangan yang terbuka pada pergelangan tangan untuk memutar perabot.',
        image: '/images/gesture%20controls/rotate-furniture.png',
        gesture: 'Putar satu tangan terbuka',
      },
      {
        title: 'Kunci Kedudukan',
        instruction: 'Tunjukkan isyarat ibu jari ke atas untuk mengunci kedudukan perabot.',
        image: '/images/gesture%20controls/lock-position.png',
        gesture: 'Ibu jari ke atas',
      },
      {
        title: 'Buka Kunci Kedudukan',
        instruction: 'Tunjukkan isyarat ibu jari ke bawah untuk membuka kunci perabot.',
        image: '/images/gesture%20controls/unlock-position.png',
        gesture: 'Ibu jari ke bawah',
      },
    ],
  },
} as const

export function GestureTutorial({
  language,
  onClose,
}: GestureTutorialProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const content = tutorialContent[language]
  const gesture = content.gestures[currentStep]
  const isFirstStep = currentStep === 0
  const isLastStep = currentStep === content.gestures.length - 1

  function goPrevious() {
    setCurrentStep((step) => Math.max(0, step - 1))
  }

  function goNext() {
    setCurrentStep((step) =>
      Math.min(content.gestures.length - 1, step + 1),
    )
  }

  return (
    <div
      className="gesture-tutorial-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <section
        className="gesture-tutorial"
        role="dialog"
        aria-modal="true"
        aria-labelledby="gesture-tutorial-title"
        aria-describedby="gesture-tutorial-description"
      >
        <div className="gesture-tutorial__handle" aria-hidden="true">
          <span />
        </div>

        <header className="gesture-tutorial__header">
          <span className="gesture-tutorial__icon" aria-hidden="true">
            <Hand size={25} weight="regular" />
          </span>

          <button
            className="gesture-tutorial__close"
            type="button"
            aria-label={content.close}
            onClick={onClose}
          >
            <X size={22} />
          </button>

          <p className="gesture-tutorial__eyebrow">{content.eyebrow}</p>
          <h2 id="gesture-tutorial-title">{content.title}</h2>
          <p
            className="gesture-tutorial__description"
            id="gesture-tutorial-description"
          >
            {content.description}
          </p>
        </header>

        <div className="gesture-tutorial__progress">
          <span>
            {content.step} {currentStep + 1} {content.of}{' '}
            {content.gestures.length}
          </span>

          <div
            className="gesture-tutorial__progress-track"
            role="progressbar"
            aria-label={`${content.step} ${currentStep + 1}`}
            aria-valuemin={1}
            aria-valuemax={content.gestures.length}
            aria-valuenow={currentStep + 1}
          >
            <span
              style={{
                width: `${((currentStep + 1) / content.gestures.length) * 100}%`,
              }}
            />
          </div>
        </div>

        <div className="gesture-tutorial__visual">
          <img
            key={gesture.image}
            src={gesture.image}
            alt={gesture.gesture}
          />
        </div>

        <div className="gesture-tutorial__copy" aria-live="polite">
          <p className="gesture-tutorial__step-label">
            {String(currentStep + 1).padStart(2, '0')}
          </p>
          <h3>{gesture.title}</h3>
          <p>{gesture.instruction}</p>
        </div>

        <nav
          className="gesture-tutorial__dots"
          aria-label="Tutorial steps"
        >
          {content.gestures.map((item, index) => (
            <button
              key={item.title}
              type="button"
              className={`gesture-tutorial__dot${index === currentStep ? ' is-active' : ''}`}
              aria-label={`${content.step} ${index + 1}: ${item.title}`}
              aria-current={index === currentStep ? 'step' : undefined}
              onClick={() => setCurrentStep(index)}
            />
          ))}
        </nav>

        <footer className="gesture-tutorial__footer">
          <button
            className="gesture-tutorial__secondary"
            type="button"
            onClick={goPrevious}
            disabled={isFirstStep}
          >
            <ArrowLeft size={18} />
            {content.previous}
          </button>

          {isLastStep ? (
            <button
              className="gesture-tutorial__primary"
              type="button"
              onClick={onClose}
            >
              {content.gotIt}
            </button>
          ) : (
            <button
              className="gesture-tutorial__primary"
              type="button"
              onClick={goNext}
            >
              {content.next}
              <ArrowRight size={18} />
            </button>
          )}
        </footer>
      </section>
    </div>
  )
}