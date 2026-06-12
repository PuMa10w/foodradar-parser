import { MapPin } from 'lucide-react'

export default function MapPage() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Карта цен Москвы</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="h-[600px] bg-card rounded-xl border border-border flex items-center justify-center">
            <MapPin className="w-16 h-16 text-primary" />
            <span className="ml-4 text-xl">Интерактивная карта</span>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Самые дешёвые магазины</h2>
          <div className="space-y-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="p-3 rounded-lg bg-secondary/20">
                <div className="font-medium">Магазин {i}</div>
                <div className="text-sm text-muted-foreground">Открыто до 22:00</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
