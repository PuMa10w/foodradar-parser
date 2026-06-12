import { ShoppingCart } from 'lucide-react'
import { useCartStore } from '@/store/cart'

export default function CartPage() {
  const { items, getTotal, getItemCount, clear } = useCartStore()

  return (
    <div className="container mx-auto py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Корзина ({getItemCount()} товаров)</h1>
        {items.length > 0 && (
          <button onClick={clear} className="text-sm text-red-500 hover:underline">
            Очистить
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <ShoppingCart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <p className="text-lg text-muted-foreground">Корзина пуста</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {items.map(item => (
              <div key={item.product.id} className="p-4 rounded-xl bg-card border border-border flex justify-between">
                <div>
                  <h3 className="font-medium">{item.product.name}</h3>
                  <p className="text-sm text-muted-foreground">{item.product.storeName}</p>
                </div>
                <div className="text-right">
                  <div className="font-bold text-primary">{item.product.price} ₽</div>
                  <div className="text-sm text-muted-foreground">x{item.quantity}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-xl bg-card border border-border h-fit">
            <h2 className="text-xl font-semibold mb-4">Итого</h2>
            <div className="text-3xl font-bold text-primary mb-4">{getTotal().toFixed(0)} ₽</div>
            <button className="w-full py-3 bg-secondary text-white rounded-lg font-semibold hover:bg-secondary/90 transition">
              Перейти к оформлению
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
