import { useState } from 'react'
import {
  ArrowLeft,
  CaretRight,
  Info,
  Question,
} from '@phosphor-icons/react'
import {
  getTranslations,
  type Language,
} from '../i18n/language'
import './FaqScreen.css'

type FaqScreenProps = {
  onBack: () => void
  language: Language
}

export function FaqScreen({
  onBack,
  language,
}: FaqScreenProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const t = getTranslations(language).faq

  return (
    <section
      className="screen-page faq-screen"
      aria-labelledby="faq-title"
    >
      <header className="faq-topbar">
        <button
          type="button"
          className="faq-back"
          onClick={onBack}
          aria-label={t.back}
        >
          <ArrowLeft size={20} />
        </button>

        <h2>{t.topbar}</h2>

        <span
          className="faq-topbar-spacer"
          aria-hidden="true"
        />
      </header>

      <header className="faq-intro">
        <div className="faq-intro__icon">
          <Question size={27} />
        </div>

        <h1 id="faq-title">{t.title}</h1>

        <p>{t.description}</p>
      </header>

      <div className="faq-list">
        {t.questions.map((question, index) => {
          const isOpen = openIndex === index

          return (
            <div className="faq-item" key={question}>
              <button
                type="button"
                className="faq-question"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                onClick={() =>
                  setOpenIndex(isOpen ? null : index)
                }
              >
                <span>{question}</span>

                <CaretRight
                  size={18}
                  className={`faq-caret ${isOpen ? 'faq-caret--open' : ''
                    }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <p
                  className="faq-answer"
                  id={`faq-answer-${index}`}
                >
                  {t.answers[index]}
                </p>
              )}
            </div>
          )
        })}
      </div>

      <aside className="faq-help">
        <Info size={20} aria-hidden="true" />

        <div>
          <strong>{t.stillNeedHelp}</strong>

          <p>{t.prototypeDescription}</p>
        </div>
      </aside>
    </section>
  )
}