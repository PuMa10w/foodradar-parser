import { render, screen } from '@testing-library/react'
import { ProductCard } from '@/components/ProductCard'

describe('ProductCard', () => {
  it('renders product info', () => {
    render(
      <ProductCard
        name="Молоко"
        price={89.9}
        inStock={true}
        storeName="Пятёрочка"
      />
    )
    
    expect(screen.getByText('Молоко')).toBeInTheDocument()
    expect(screen.getByText('89.9')).toBeInTheDocument()
    expect(screen.getByText('Пятёрочка')).toBeInTheDocument()
  })

  it('shows out of stock badge', () => {
    render(
      <ProductCard
        name="Хлеб"
        price={35}
        inStock={false}
        storeName="Магнит"
      />
    )
    
    expect(screen.getByText('Нет в наличии')).toBeInTheDocument()
  })
})
