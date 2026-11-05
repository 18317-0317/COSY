import { useEffect, useRef, useState } from 'react'
import type {
  ReactNode,
  ButtonHTMLAttributes,
} from 'react'
import './StarButton.css'

type StarButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
}

export function StarButton({
  children,
  className = '',
  onClick,
  ...props
}: StarButtonProps) {
  const [isAnimating, setIsAnimating] = useState(false)
  const timeoutRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== undefined) {
        window.clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    if (timeoutRef.current !== undefined) {
      window.clearTimeout(timeoutRef.current)
    }

    // Restart the star animation on every click.
    setIsAnimating(false)

    requestAnimationFrame(() => {
      setIsAnimating(true)
    })

    timeoutRef.current = window.setTimeout(() => {
      setIsAnimating(false)
    }, 1000)

    // Preserve the button's original functionality.
    onClick?.(event)
  }

  return (
    <button
      {...props}
      className={`star-button ${isAnimating ? 'is-animating' : ''} ${className}`}
      onClick={handleClick}
    >
      <span className="star-button-label">{children}</span>

      {Array.from({ length: 6 }, (_, index) => (
        <span
          key={index}
          className={`star star-${index + 1}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0 14.8 9.2 24 12 14.8 14.8 12 24 9.2 14.8 0 12 9.2 9.2Z" />
          </svg>
        </span>
      ))}
    </button>
  )
}