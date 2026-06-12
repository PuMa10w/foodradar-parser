import './globals.css'
import { ShoppingCart, Map, Store, BarChart3 } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export const metadata = {
  title: 'FoodRadar Moscow',
  description: 'AI-платформа для сравнения цен на продукты',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

function Header() {
  const nav = [
    { href: '/', label: 'Главная', icon: null },
    { href: '/stores', label: 'Магазины', icon: Store },
    { href: '/map', label: 'Карта', icon: Map },
    { href: '/cart', label: 'Корзина', icon: ShoppingCart },
  ]

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-0 z-50 border-b border-border bg-card/50 backdrop-blur"
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          FoodRadar
        </Link>
        <nav className="flex items-center gap-6">
          {nav.map(item => (
            <Link key={item.href} href={item.href} className="text-sm hover:text-primary transition">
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
