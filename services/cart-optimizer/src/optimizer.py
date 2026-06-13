# services/cart-optimizer/src/optimizer.py
from itertools import combinations
from typing import List, Dict, Tuple

class CartOptimizer:
    def optimize(self, items: List[str], stores: List[Dict]) -> Dict:
        product_prices = self._get_prices(items, stores)
        best_combo = self._find_best_combination(items, product_prices)
        return {'total': best_combo['total'], 'distribution': best_combo['distribution']}

    def _get_prices(self, items: List[str], stores: List[Dict]) -> Dict:
        prices = {}
        for store in stores:
            prices[store['name']] = {item: store['prices'].get(item, 0) for item in items}
        return prices

    def _find_best_combination(self, items: List[str], prices: Dict) -> Dict:
        store_names = list(prices.keys())
        best = {'total': float('inf'), 'distribution': {}}
        
        for r in range(1, min(len(store_names) + 1, 5)):
            for combo in combinations(store_names, r):
                total = self._calculate_combo_total(items, combo, prices)
                if total < best['total']:
                    best = {'total': total, 'distribution': self._distribute_items(items, combo, prices)}
        return best

    def _calculate_combo_total(self, items: List[str], stores: Tuple, prices: Dict) -> float:
        total = 0
        for item in items:
            item_prices = [prices[s].get(item, 0) for s in stores]
            total += min(item_prices) if item_prices else 0
        return total

    def _distribute_items(self, items: List[str], stores: Tuple, prices: Dict) -> Dict:
        distribution = {s: [] for s in stores}
        for item in items:
            best_store = min(stores, key=lambda s: prices[s].get(item, 0))
            distribution[best_store].append(item)
        return distribution
