import { useQuery } from '@tanstack/react-query'
import { searchProducts, getMoscowPriceIndex } from '@/lib/api'

export function useSearchProducts(query: string, enabled = true) {
  return useQuery({
    queryKey: ['products', query],
    queryFn: () => searchProducts(query),
    enabled: enabled && query.length > 0,
    staleTime: 60000,
  })
}
