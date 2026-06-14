import './globals.css'
import './seo'
import { ShoppingCart, Map, Store, BarChart3, Bell, User, Search } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { BottomNav } from '@/components/BottomNav'
import { MobileSidebar } from '@/components/MobileSidebar'
import { WebSocketProvider } from '@/components/WebSocketProvider'
import { PushNotifications } from '@/components/PushNotifications'
import { useMobileLayout } from '@/hooks/use-mobile-layout'

export const metadata = {
  title: 'FoodRadar Moscow',
  description: 'AI-платформа для сравнения цен на продукты в Москве',
  keywords: ['цены', 'продукты', 'москва', 'акции', 'экономия'],
  viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
  themeColor: '#0F172A',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  useMobileLayout()

  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased safe-area-inset">
        <WebSocketProvider>
          <MobileSidebar />
          <Header />
          <main className="pb-20 md:pb-0">{children}</main>
          <Footer />
          <BottomNav />
          <PushNotifications />
        </WebSocketProvider>
      </body>
    </html>
  )
}

function Header() {
  const nav = [
    { href: '/', label: 'Главная' },
    { href: '/stores', label: 'Магазины' },
    { href: '/map', label: 'Карта' },
    { href: '/cart', label: 'Корзина' },
  ]

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-30 border-b border-border bg-card/80 backdrop-blur safe-area-inset"
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          FoodRadar
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {nav.map(item => (
            <Link key={item.href} href={item.href} className="text-sm hover:text-primary transition touch-target">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </motion.header>
  )
}

function Footer() {
  return (
    <footer className="border-t border-border py-8 mt-20">
      <div className="container mx-auto px-4 text-center text-muted-foreground">
        <p>&copy; 2024 FoodRadar Moscow. Все права защищены.</p>
      </div>
    </footer>
  )
}
