import { StoresGrid } from '@/components/StoresGrid'

export default function StoresPage() {
  return (
    <div className="container mx-auto py-8 mobile-padding">
      <h1 className="text-3xl font-bold mb-6 gradient-text">Все магазины Москвы</h1>
      <p className="text-muted-foreground mb-8">20 сетей с акциями в режиме реального времени</p>
      <StoresGrid />
    </div>
  )
}
