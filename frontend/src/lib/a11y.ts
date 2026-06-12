// src/lib/a11y.ts
export function announce(message: string) {
  const announcer = document.getElementById('a11y-announcer')
  if (announcer) {
    announcer.textContent = message
  }
}

export function trapFocus(element: HTMLElement) {
  const focusable = element.querySelectorAll<HTMLElement>(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  )
  const first = focusable[0]
  const last = focusable[focusable.length - 1]

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === first) {
        last?.focus()
        e.preventDefault()
      } else if (!e.shiftKey && document.activeElement === last) {
        first?.focus()
        e.preventDefault()
      }
    }
  }

  element.addEventListener('keydown', handleKeyDown)
  return () => element.removeEventListener('keydown', handleKeyDown)
}
