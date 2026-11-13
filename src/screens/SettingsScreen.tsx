import {
  Camera,
  CaretRight,
  Check,
  GearSix,
  Globe,
  Hand,
  Info,
  Moon,
  Palette,
  Question,
  Sun,
  Trash,
  X,
} from '@phosphor-icons/react'
import { useState } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { flushSync } from 'react-dom'
import {
  getTranslations,
  languageOptions,
  type Language,
} from '../i18n/language'
import './SettingsScreen.css'
import { GestureTutorial } from '../components/GestureTutorial'
import { playSound } from '../services/soundManager'
type Theme = 'light' | 'dark'

type CameraStatus = 'granted' | 'denied' | 'prompt' | 'unsupported'

type DialogType = 'camera' | 'howToUse' | 'clearProjects' | 'projectInfo' | null

type SettingRowProps = {
  icon: ReactNode
  label: string
  detail?: string
  destructive?: boolean
  onClick: () => void
}

function SettingRow({
  icon,
  label,
  detail,
  destructive,
  onClick,
}: SettingRowProps) {
  return (
    <button
      className={`setting-row${destructive ? ' setting-row--destructive' : ''}`}
      type="button"
      onClick={onClick}
    >
      <span className="setting-row__icon">{icon}</span>

      <span className="setting-row__copy">
        <strong>{label}</strong>
        {detail && <small>{detail}</small>}
      </span>

      <CaretRight size={20} aria-hidden="true" />
    </button>
  )
}

type SettingsScreenProps = {
  onOpenFAQ: () => void
  theme: Theme
  onChangeTheme: (theme: Theme) => void
  language: Language
  onChangeLanguage: (language: Language) => void
  onClearLocalProjects: () => boolean
}

const dialogText = {
  en: {
    cameraTitle: 'Camera Permission',
    cameraDescription:
      'This shows the permission status recorded by your browser. COSY will not request camera access or turn on your camera from this screen.',
    granted: 'Granted',
    denied: 'Denied',
    prompt: 'Not decided yet',
    unsupported: 'Unable to check',
    checkAgain: 'Check again',
    cameraHint:
      'If the status is denied, you can review camera permissions in your browser settings. If it says not decided yet, no permission decision has been recorded.',
    howTitle: 'How to Use COSY',
    howDescription:
      'A quick guide to getting started with your interior design project.',
    howSteps: [
      {
        title: '1. Explore the app',
        body: 'Browse the Home, Projects and Explore sections to discover the available designs and furniture.',
      },
      {
        title: '2. Create a design',
        body: 'Choose Create New Design and follow the on-screen steps to start your own interior design project.',
      },
      {
        title: '3. Review your projects',
        body: 'Open My Projects to view projects you have created. Select a project to view or continue working on it when those options are available.',
      },
      {
        title: '4. Personalise your experience',
        body: 'Use Settings to change the app language or switch between light and dark appearance.',
      },
    ],
    clearTitle: 'Clear Local Projects?',
    clearDescription:
      'This will delete projects you created and saved on this browser. The original sample projects will remain available. This action cannot be undone.',
    cancel: 'Cancel',
    clearConfirm: 'Clear my projects',
    clearSuccess: 'Your local projects have been cleared.',
    clearFailure: 'Projects could not be cleared. Please try again.',
    projectTitle: 'About COSY',
    projectDescription:
      'COSY is a Final Year Project (FYP) focused on an accessible and user-friendly interior design experience. It brings together design exploration, project management and furniture-related features in one application.',
    projectDisclaimer:
      'The available features depend on the current implementation of this project.',
    done: 'Done',
    close: 'Close',
  },
  'zh-CN': {
    cameraTitle: '摄像头权限',
    cameraDescription:
      '这里仅显示浏览器记录的权限状态。COSY 不会在此页面申请摄像头权限，也不会开启摄像头。',
    granted: '已允许',
    denied: '已拒绝',
    prompt: '尚未决定',
    unsupported: '无法查询',
    checkAgain: '重新查询',
    cameraHint:
      '如果显示已拒绝，你可以到浏览器设置中检查摄像头权限。如果显示尚未决定，代表浏览器尚未记录你的授权决定。',
    howTitle: 'COSY 使用指南',
    howDescription: '以下是开始使用室内设计项目的简单指南。',
    howSteps: [
      {
        title: '1. 浏览应用',
        body: '浏览 Home、Projects 和 Explore 页面，了解应用提供的设计与家具内容。',
      },
      {
        title: '2. 创建设计',
        body: '选择 Create New Design，并按照页面上的步骤开始创建自己的室内设计项目。',
      },
      {
        title: '3. 查看项目',
        body: '进入 My Projects 查看自己创建的项目。根据目前提供的功能，选择项目查看或继续操作。',
      },
      {
        title: '4. 个性化设置',
        body: '进入 Settings 切换应用语言，或选择浅色与深色外观。',
      },
    ],
    clearTitle: '清除本地项目？',
    clearDescription:
      '此操作会删除储存在当前浏览器中的用户自建项目，原有的示例项目会保留。删除后无法恢复。',
    cancel: '取消',
    clearConfirm: '确认清除项目',
    clearSuccess: '本地项目已清除。',
    clearFailure: '无法清除项目，请重试。',
    projectTitle: '关于 COSY',
    projectDescription:
      'COSY 是一个毕业专题项目（FYP），旨在提供简单易用的室内设计体验。应用整合了设计探索、项目管理以及家具相关功能。',
    projectDisclaimer: '实际可使用的功能取决于本项目目前的开发进度。',
    done: '完成',
    close: '关闭',
  },
  ms: {
    cameraTitle: 'Kebenaran Kamera',
    cameraDescription:
      'Paparan ini hanya menunjukkan status kebenaran yang direkodkan oleh pelayar. COSY tidak akan meminta kebenaran kamera atau menghidupkan kamera dari halaman ini.',
    granted: 'Dibenarkan',
    denied: 'Ditolak',
    prompt: 'Belum diputuskan',
    unsupported: 'Tidak dapat disemak',
    checkAgain: 'Semak semula',
    cameraHint:
      'Jika status ditolak, semak kebenaran kamera dalam tetapan pelayar. Jika belum diputuskan, pelayar belum merekodkan keputusan kebenaran anda.',
    howTitle: 'Cara Menggunakan COSY',
    howDescription:
      'Panduan ringkas untuk memulakan projek reka bentuk dalaman anda.',
    howSteps: [
      {
        title: '1. Terokai aplikasi',
        body: 'Layari bahagian Home, Projects dan Explore untuk melihat reka bentuk dan perabot yang tersedia.',
      },
      {
        title: '2. Cipta reka bentuk',
        body: 'Pilih Create New Design dan ikut langkah pada skrin untuk memulakan projek reka bentuk dalaman anda.',
      },
      {
        title: '3. Semak projek anda',
        body: 'Buka My Projects untuk melihat projek yang telah anda cipta. Pilih projek untuk melihat atau meneruskannya jika fungsi tersebut tersedia.',
      },
      {
        title: '4. Peribadikan aplikasi',
        body: 'Gunakan Settings untuk menukar bahasa aplikasi atau memilih paparan cerah dan gelap.',
      },
    ],
    clearTitle: 'Kosongkan Projek Tempatan?',
    clearDescription:
      'Tindakan ini akan memadamkan projek yang anda cipta dan simpan dalam pelayar ini. Projek contoh asal akan dikekalkan. Tindakan ini tidak boleh dibuat asal.',
    cancel: 'Batal',
    clearConfirm: 'Kosongkan projek saya',
    clearSuccess: 'Projek tempatan anda telah dikosongkan.',
    clearFailure: 'Projek tidak dapat dikosongkan. Sila cuba lagi.',
    projectTitle: 'Tentang COSY',
    projectDescription:
      'COSY ialah Projek Tahun Akhir (FYP) yang memfokuskan pengalaman reka bentuk dalaman yang mudah digunakan. Aplikasi ini menggabungkan penerokaan reka bentuk, pengurusan projek dan ciri berkaitan perabot.',
    projectDisclaimer:
      'Ciri yang tersedia bergantung pada pelaksanaan semasa projek ini.',
    done: 'Selesai',
    close: 'Tutup',
  },
} as const

export function SettingsScreen({
  onOpenFAQ,
  theme,
  onChangeTheme,
  language,
  onChangeLanguage,
  onClearLocalProjects,
}: SettingsScreenProps) {
  const [message, setMessage] = useState('')
  const [appearanceOpen, setAppearanceOpen] = useState(false)
  const [languageOpen, setLanguageOpen] = useState(false)
  const [gestureTutorialOpen, setGestureTutorialOpen] = useState(false)
  const [activeDialog, setActiveDialog] = useState<DialogType>(null)
  const [cameraStatus, setCameraStatus] = useState<CameraStatus | null>(null)
  const [cameraChecking, setCameraChecking] = useState(false)

  const t = getTranslations(language)
  const s = t.settings

  const d =
    language === 'zh-CN'
      ? dialogText['zh-CN']
      : language === 'ms'
        ? dialogText.ms
        : dialogText.en

  const selectedLanguage =
    languageOptions.find((option) => option.value === language)?.label ??
    'English'

  const cameraStatusLabel = cameraStatus
    ? {
      granted: d.granted,
      denied: d.denied,
      prompt: d.prompt,
      unsupported: d.unsupported,
    }[cameraStatus]
    : s.notRequested

  async function checkCameraPermission() {
    setCameraChecking(true)
    setCameraStatus(null)

    try {
      if (!navigator.permissions?.query) {
        setCameraStatus('unsupported')
        return
      }

      // Query the browser's recorded permission only.
      // This does NOT request camera access or turn on the camera.
      const permission = await navigator.permissions.query({
        name: 'camera',
      } as PermissionDescriptor)

      const status = permission.state

      if (status === 'granted') {
        setCameraStatus('granted')
      } else if (status === 'denied') {
        setCameraStatus('denied')
      } else {
        setCameraStatus('prompt')
      }
    } catch {
      // Some browsers do not support querying camera permission.
      setCameraStatus('unsupported')
    } finally {
      setCameraChecking(false)
    }
  }

  function chooseTheme(
    nextTheme: Theme,
    event: MouseEvent<HTMLButtonElement>,
  ) {
    // Close the appearance dialog after choosing a theme.
    setAppearanceOpen(false)
    playSound(nextTheme === 'light' ? 'toggle-on' : 'toggle-off')
    setMessage(
      nextTheme === 'light' ? s.lightSelected : s.darkSelected,
    )

    const root = document.documentElement

    // Remember where the user clicked.
    root.style.setProperty(
      '--theme-transition-x',
      `${event.clientX}px`,
    )

    root.style.setProperty(
      '--theme-transition-y',
      `${event.clientY}px`,
    )

    // Respect the user's reduced-motion preference.
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    // Support browsers that don't implement View Transitions.
    const transitionDocument = document as Document & {
      startViewTransition?: (callback: () => void) => {
        finished: Promise<void>
      }
    }

    if (
      prefersReducedMotion ||
      !transitionDocument.startViewTransition
    ) {
      onChangeTheme(nextTheme)
      return
    }

    // Temporarily separate theme transitions from navigation transitions.
    root.classList.add('theme-transitioning')

    // Animate the actual React theme change.
    const transition = transitionDocument.startViewTransition(() => {
      flushSync(() => {
        onChangeTheme(nextTheme)
      })
    })

    // Clean up after the circular reveal finishes.
    void transition.finished.finally(() => {
      root.classList.remove('theme-transitioning')

      root.style.removeProperty('--theme-transition-x')
      root.style.removeProperty('--theme-transition-y')
    })
  }

  function chooseLanguage(nextLanguage: Language) {
    playSound('select')
    onChangeLanguage(nextLanguage)
    setLanguageOpen(false)
    setMessage(getTranslations(nextLanguage).settings.languageSaved)
  }

  function closeDialog() {
    setActiveDialog(null)
  }

  function clearProjects() {
    const success = onClearLocalProjects()

    if (success) {
      playSound('delete')
      setMessage(d.clearSuccess)
      setActiveDialog(null)
    } else {
      setMessage(d.clearFailure)
    }
  }

  return (
    <section
      className="screen-page settings-screen"
      aria-labelledby="settings-title"
    >
      <header className="screen-intro">
        <p className="screen-eyebrow">{s.eyebrow}</p>
        <h1 id="settings-title">{s.title}</h1>
        <p>{s.description}</p>
      </header>

      <p className="screen-status" aria-live="polite">
        {message}
      </p>

      <section
        className="settings-group"
        aria-labelledby="preferences-title"
      >
        <h2 id="preferences-title">{s.preferences}</h2>

        <SettingRow
          icon={<Globe size={21} />}
          label={s.language}
          detail={selectedLanguage}
          onClick={() => {
            setMessage('')
            playSound('open')
            setLanguageOpen(true)
          }}
        />

        <SettingRow
          icon={<Palette size={21} />}
          label={s.appearance}
          detail={theme === 'light' ? s.light : s.dark}
          onClick={() => {
            setMessage('')
            playSound('open')
            setAppearanceOpen(true)
          }}
        />
      </section>

      <section className="settings-group" aria-labelledby="camera-title">
        <h2 id="camera-title">{s.cameraGroup}</h2>

        <SettingRow
          icon={<Camera size={21} />}
          label={s.cameraPermission}
          detail={cameraStatusLabel}
          onClick={() => {
            setMessage('')
            playSound('open')
            setActiveDialog('camera')
            void checkCameraPermission()
          }}
        />

        <SettingRow
          icon={<Hand size={21} />}
          label={s.gestureControls}
          detail={s.gestureControls}
          onClick={() => {
            setMessage('')
            playSound('open')
            setGestureTutorialOpen(true)
          }}
        />
      </section>

      <section className="settings-group" aria-labelledby="support-title">
        <h2 id="support-title">{s.support}</h2>

        <SettingRow
          icon={<Info size={21} />}
          label={s.howToUse}
          onClick={() => {
            setMessage('')
            playSound('open')
            setActiveDialog('howToUse')
          }}
        />

        <SettingRow
          icon={<Question size={21} />}
          label={s.faq}
          onClick={onOpenFAQ}
        />
      </section>

      <section className="settings-group" aria-labelledby="data-title">
        <h2 id="data-title">{s.data}</h2>

        <SettingRow
          icon={<Trash size={21} />}
          label={s.clearProjects}
          destructive
          onClick={() => {
            setMessage('')
            playSound('open')
            setActiveDialog('clearProjects')
          }}
        />
      </section>

      <section
        className="settings-group settings-group--about"
        aria-labelledby="about-title"
      >
        <h2 id="about-title">{s.about}</h2>

        <SettingRow
          icon={<GearSix size={21} />}
          label={s.projectInformation}
          onClick={() => {
            setMessage('')
            playSound('open')
            setActiveDialog('projectInfo')
          }}
        />
      </section>

      {/* Language selection dialog */}
      {languageOpen && (
        <div
          className="appearance-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setLanguageOpen(false)
            }
          }}
        >
          <section
            className="appearance-dialog language-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="language-title"
          >
            <button
              className="appearance-close"
              type="button"
              aria-label="Close language settings"
              onClick={() => {
                playSound('close')
                setLanguageOpen(false)
              }}
            >
              <X size={20} />
            </button>

            <span className="appearance-dialog__icon">
              <Globe size={24} />
            </span>

            <h2 id="language-title">{s.language}</h2>

            <p className="appearance-description">
              {language === 'zh-CN'
                ? '选择你想使用的应用语言。'
                : language === 'ms'
                  ? 'Pilih bahasa yang ingin anda gunakan dalam aplikasi.'
                  : 'Choose the language you want to use throughout the app.'}
            </p>

            <div className="appearance-options">
              {languageOptions.map((option) => {
                const isSelected = language === option.value

                return (
                  <button
                    key={option.value}
                    type="button"
                    className={`appearance-option${isSelected ? ' is-selected' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => chooseLanguage(option.value)}
                  >
                    <span className="appearance-option__icon">
                      <Globe size={22} />
                    </span>

                    <span className="appearance-option__copy">
                      <strong>{option.label}</strong>
                      <small>
                        {option.value === 'en'
                          ? 'English'
                          : option.value === 'zh-CN'
                            ? '简体中文'
                            : 'Bahasa Melayu'}
                      </small>
                    </span>

                    {isSelected && (
                      <Check
                        className="appearance-option__check"
                        size={20}
                      />
                    )}
                  </button>
                )
              })}
            </div>

            <button
              className="appearance-done"
              type="button"
              onClick={() => {
                playSound('close')
                setLanguageOpen(false)
              }}
            >
              {s.done}
            </button>
          </section>
        </div>
      )}

      {/* Appearance selection dialog */}
      {appearanceOpen && (
        <div
          className="appearance-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              playSound('close')
              setAppearanceOpen(false)
            }
          }}
        >
          <section
            className="appearance-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="appearance-title"
          >
            <button
              className="appearance-close"
              type="button"
              aria-label={s.closeAppearance}
              onClick={() => {
                playSound('close')
                setAppearanceOpen(false)
              }}
            >
              <X size={20} />
            </button>

            <span className="appearance-dialog__icon">
              <Palette size={24} />
            </span>

            <h2 id="appearance-title">{s.appearance}</h2>

            <p className="appearance-description">
              {s.appearanceDescription}
            </p>

            <div className="appearance-options">
              <button
                type="button"
                className={`appearance-option${theme === 'light' ? ' is-selected' : ''}`}
                aria-pressed={theme === 'light'}
                onClick={(event) => chooseTheme('light', event)}
              >
                <span className="appearance-option__icon appearance-option__icon--light">
                  <Sun size={23} />
                </span>

                <span className="appearance-option__copy">
                  <strong>{s.light}</strong>
                  <small>{s.lightDescription}</small>
                </span>

                {theme === 'light' && (
                  <Check className="appearance-option__check" size={20} />
                )}
              </button>

              <button
                type="button"
                className={`appearance-option${theme === 'dark' ? ' is-selected' : ''}`}
                aria-pressed={theme === 'dark'}
                onClick={(event) => chooseTheme('dark', event)}
              >
                <span className="appearance-option__icon appearance-option__icon--dark">
                  <Moon size={23} />
                </span>

                <span className="appearance-option__copy">
                  <strong>{s.dark}</strong>
                  <small>{s.darkDescription}</small>
                </span>

                {theme === 'dark' && (
                  <Check className="appearance-option__check" size={20} />
                )}
              </button>
            </div>

            <button
              className="appearance-done"
              type="button"
              onClick={() => {
                playSound('close')
                setAppearanceOpen(false)
              }}
            >
              {s.done}
            </button>
          </section>
        </div>
      )}

      {/* Camera permission status dialog */}
      {activeDialog === 'camera' && (
        <div
          className="appearance-overlay"
          onClick={() => {
            playSound('close')
            closeDialog()
          }}
        >
          <section
            className="appearance-dialog feature-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="camera-dialog-title"
          >
            <button
              className="appearance-close"
              type="button"
              aria-label={d.close}
              onClick={closeDialog}
            >
              <X size={20} />
            </button>

            <span className="appearance-dialog__icon">
              <Camera size={24} />
            </span>

            <h2 id="camera-dialog-title">{d.cameraTitle}</h2>
            <p className="appearance-description">{d.cameraDescription}</p>

            <div className="permission-status-card" aria-live="polite">
              <span className="permission-status-card__label">
                {cameraChecking
                  ? language === 'zh-CN'
                    ? '正在查询…'
                    : language === 'ms'
                      ? 'Sedang menyemak…'
                      : 'Checking…'
                  : language === 'zh-CN'
                    ? '当前状态'
                    : language === 'ms'
                      ? 'Status semasa'
                      : 'Current status'}
              </span>

              <strong
                className={`permission-status permission-status--${cameraStatus ?? 'unknown'}`}
              >
                {cameraChecking
                  ? '…'
                  : cameraStatusLabel}
              </strong>
            </div>

            <p className="feature-dialog__note">{d.cameraHint}</p>

            <button
              className="appearance-done"
              type="button"
              disabled={cameraChecking}
              onClick={() => void checkCameraPermission()}
            >
              {cameraChecking ? '…' : d.checkAgain}
            </button>
          </section>
        </div>
      )}

      {/* General usage guide */}
      {activeDialog === 'howToUse' && (
        <div
          className="appearance-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              playSound('close')
              closeDialog()
            }
          }}
        >
          <section
            className="appearance-dialog feature-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="how-to-use-title"
          >
            <button
              className="appearance-close"
              type="button"
              aria-label={d.close}
              onClick={closeDialog}
            >
              <X size={20} />
            </button>

            <span className="appearance-dialog__icon">
              <Info size={24} />
            </span>

            <h2 id="how-to-use-title">{d.howTitle}</h2>
            <p className="appearance-description">{d.howDescription}</p>

            <div className="guide-steps">
              {d.howSteps.map((step) => (
                <article className="guide-step" key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>

            <button
              className="appearance-done"
              type="button"
              onClick={closeDialog}
            >
              {d.done}
            </button>
          </section>
        </div>
      )}

      {/* Clear projects confirmation */}
      {activeDialog === 'clearProjects' && (
        <div
          className="appearance-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              playSound('close')
              closeDialog()
            }
          }}
        >
          <section
            className="appearance-dialog feature-dialog"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="clear-projects-title"
            aria-describedby="clear-projects-description"
          >
            <button
              className="appearance-close"
              type="button"
              aria-label={d.close}
              onClick={closeDialog}
            >
              <X size={20} />
            </button>

            <span className="appearance-dialog__icon feature-dialog__icon--danger">
              <Trash size={24} />
            </span>

            <h2 id="clear-projects-title">{d.clearTitle}</h2>

            <p
              id="clear-projects-description"
              className="appearance-description"
            >
              {d.clearDescription}
            </p>

            <div className="confirmation-actions">
              <button
                className="confirmation-cancel"
                type="button"
                onClick={closeDialog}
              >
                {d.cancel}
              </button>

              <button
                className="confirmation-delete"
                type="button"
                onClick={clearProjects}
              >
                {d.clearConfirm}
              </button>
            </div>
          </section>
        </div>
      )}

      {/* Project information */}
      {activeDialog === 'projectInfo' && (
        <div
          className="appearance-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              playSound('close')
              closeDialog()
            }
          }}
        >
          <section
            className="appearance-dialog feature-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-info-title"
          >
            <button
              className="appearance-close"
              type="button"
              aria-label={d.close}
              onClick={closeDialog}
            >
              <X size={20} />
            </button>

            <span className="appearance-dialog__icon">
              <GearSix size={24} />
            </span>

            <h2 id="project-info-title">{d.projectTitle}</h2>
            <p className="appearance-description">
              {d.projectDescription}
            </p>
            <p className="feature-dialog__note">{d.projectDisclaimer}</p>

            <button
              className="appearance-done"
              type="button"
              onClick={closeDialog}
            >
              {d.done}
            </button>
          </section>
        </div>
      )}

      {/* Gesture controls tutorial carousel */}
      {gestureTutorialOpen && (
        <GestureTutorial
          language={language}
          onClose={() => {
            playSound('close')
            setGestureTutorialOpen(false)
          }}
        />
      )}
    </section>
  )
}