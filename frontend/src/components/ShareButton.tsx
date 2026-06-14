import { Share2 } from 'lucide-react'
import { trackEvent, EVENTS } from '@/lib/analytics'

export function ShareButton({ title, text, url }: { title: string; text: string; url: string }) {
  const handleShare = async () => {
    trackEvent(EVENTS.SHARE, { title })
    
    if ('share' in navigator && navigator.canShare()) {
      try {
        await navigator.share({ title, text, url })
      } catch (err) {
        console.error('Share failed:', err)
      }
    } else {
      // Fallback - copy to clipboard
      await navigator.clipboard.writeText(url)
      alert('Ссылка скопирована!')
    }
  }

  return (
    <button
      onClick={handleShare}
      className="p-2 bg-primary/10 rounded-lg hover:bg-primary/20 transition touch-target"
      aria-label="Поделиться"
    >
      <Share2 className="w-4 h-4 text-primary" />
    </button>
  )
}
