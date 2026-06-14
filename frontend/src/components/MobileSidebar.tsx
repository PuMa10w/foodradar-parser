import { useState, useEffect } from 'react'
import { Menu, X, Home, Search, ShoppingCart, Map, Bell, User } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

export function MobileSidebar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  // Закрываем при навигации
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  // Блокируем скролл при открытом меню
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [open])

  const nav = [
    { href: '/', label: 'Главная', icon: Home },
    { href: '/search', label: 'Поиск', icon: Search },
    { href: '/cart', label: 'Корзина', icon: ShoppingCart },
    { href: '/map', label: 'Карта', icon: Map },
    { href: '/notifications', label: 'Уведомления', icon: Bell },
    { href: '/profile', label: 'Профиль', icon: User },
  ]

  return (
    <>
      {/* Menu button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed top-4 left-4 z-40 p-2 bg-card rounded-lg border border-border md:hidden touch-target"
        aria-label="Меню"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 md:hidden"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ x: -256 }}
            animate={{ x: 0 }}
            exit={{ x: -256 }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-50 md:hidden safe-area-inset"
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xl font-bold">FoodRadar</span>
                <button onClick={() => setOpen(false)} className="p-1">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="space-y-1">
                {nav.map(item => {
                  const Icon = item.icon
                  const active = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 px-3 py-3 rounded-lg transition ${
                        active ? 'bg-primary/10 text-primary' : 'hover:bg-muted'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      {item.label}
                    </Link>
                  )
                })}
              </nav>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
