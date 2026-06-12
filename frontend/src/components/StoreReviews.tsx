import { Star, MessageCircle } from 'lucide-react'

interface Review {
  id: string
  userName: string
  rating: number
  comment: string
  date: string
}

export function StoreReviews({ reviews }: { reviews: Review[] }) {
  return (
    <div className="p-6 rounded-xl bg-card border border-border">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <MessageCircle className="w-5 h-5" />
        Отзывы о магазине
      </h2>

      <div className="space-y-4">
        {reviews.map(r => (
          <div key={r.id} className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex-shrink-0" />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium">{r.userName}</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < r.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted'}`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{r.comment}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
