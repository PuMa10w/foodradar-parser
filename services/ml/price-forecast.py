#!/usr/bin/env python3
"""AI Price Forecast - Simple ML Model for price prediction"""

import numpy as np
from typing import List, Dict
from datetime import datetime, timedelta

class PriceForecaster:
    def __init__(self):
        self.history_window = 30  # дней

    def predict(self, price_history: List[Dict[str, float]]) -> List[Dict]:
        """Простой ML прогноз на основе тренда"""
        if len(price_history) < 3:
            return []
        
        prices = [p['price'] for p in price_history[-self.history_window:]]
        dates = [datetime.fromisoformat(p['date']) for p in price_history[-self.history_window:]]
        
        # Линейная регрессия для тренда
        x = np.array([(d - dates[0]).days for d in dates])
        y = np.array(prices)
        
        # Простой slope
        slope = np.polyfit(x, y, 1)[0] if len(x) > 1 else 0
        
        # Прогноз на 7 дней
        forecasts = []
        for i in range(1, 8):
            predicted_price = prices[-1] + slope * i
            # Добавляем сезонность (выходные чуть дороже)
            if datetime.now().weekday() in [5, 6]:
                predicted_price *= 1.02  # +2% в выходные
            
            forecasts.append({
                'date': (dates[-1] + timedelta(days=i)).isoformat(),
                'predicted_price': round(predicted_price, 2),
                'confidence': 0.85 - i * 0.02,  # Точность падает с расстоянием
            })
        
        return forecasts

    def analyze_discount(self, current: float, previous: float) -> Dict:
        """Анализ скидки"""
        discount = (previous - current) / previous * 100
        return {
            'real_discount': discount,
            'is_suspicious': discount > 50,  # Подозрительно высокая скидка
            'trend': 'falling' if discount > 0 else 'rising',
        }

# Usage
if __name__ == '__main__':
    forecaster = PriceForecaster()
    history = [
        {'date': '2024-05-01', 'price': 95.0},
        {'date': '2024-05-08', 'price': 89.9},
        {'date': '2024-05-15', 'price': 87.5},
    ]
    print(forecaster.predict(history))
