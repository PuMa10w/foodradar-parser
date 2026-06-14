export function useHaptic() {
  const vibrate = (pattern: number | number[] = 50) => {
    if ('vibrate' in navigator) {
      navigator.vibrate(pattern)
    }
  }

  const impact = (style: 'light' | 'medium' | 'heavy' = 'light') => {
    // iOS Taptic Engine support
    const intensities: Record<string, number> = {
      light: 50,
      medium: 100,
      heavy: 200,
    }
    vibrate(intensities[style])
  }

  const selection = () => {
    vibrate([20])
  }

  const notification = (type: 'success' | 'warning' | 'error') => {
    const patterns: Record<string, number[]> = {
      success: [50, 50, 50],
      warning: [100, 50, 100],
      error: [200, 50, 200],
    }
    vibrate(patterns[type])
  }

  return { impact, selection, notification }
}

// Пример использования в компонентах
export function HapticButton({ onClick, children }: any) {
  const { impact } = useHaptic()
  
  return (
    <button
      onClick={e => {
        impact('light')
        onClick?.(e)
      }}
    >
      {children}
    </button>
  )
}
