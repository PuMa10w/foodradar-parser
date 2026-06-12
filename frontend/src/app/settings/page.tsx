import { Bell, ShoppingCart, BarChart3 } from 'lucide-react'
import { useState } from 'react'

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    priceAlerts: true,
    promoNotifications: true,
    email: false,
    telegram: true,
  })

  return (
    <div className="container mx-auto py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Настройки</h1>

      <div className="space-y-6">
        <section className="p-6 rounded-xl bg-card border border-border">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Уведомления
          </h2>

          <div className="space-y-4">
            {Object.entries(notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-muted-foreground">
                  {key === 'priceAlerts' && 'Оповещения о ценах'}
                  {key === 'promoNotifications' && 'Акции магазинов'}
                  {key === 'email' && 'Email рассылка'}
                  {key === 'telegram' && 'Telegram bot'}
                </span>
                <button
                  onClick={() => setNotifications(prev => ({ ...prev, [key]: !value }))}
                  className={`relative w-12 h-6 rounded-full transition ${
                    value ? 'bg-primary' : 'bg-muted'
                  }`}
                >
                  <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition transform ${
                    value ? 'translate-x-7' : 'translate-x-1'
                  }`} />
                </button>
              </div>
            ))}
          </div>
        </section>

        <button className="w-full py-3 bg-secondary text-white rounded-xl font-semibold hover:bg-secondary/90 transition">
          Сохранить настройки
        </button>
      </div>
    </div>
  )
}
