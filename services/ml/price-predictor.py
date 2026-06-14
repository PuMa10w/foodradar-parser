#!/usr/bin/env python3
"""Simple ML Price Forecast - Linear regression для прогноза цен"""

import json
from typing import List, Dict
from datetime import datetime, timedelta

class PricePredictor:
    def __init__(self):
        pass

    def predict(self, history: List[Dict]) -> Dict:
        """Простой линейный прогноз на основе истории цен"""
        if len(history) < 3:
            return {'predicted': None, 'confidence': 0, 'trend': 'unknown'}

        # Берём цены за последние 30 дней
        prices = [h['price'] for h in history[-30:]]
        
        # Линейная регрессия (простой способ)
        n = len(prices)
        x = list(range(n))
        y = prices

        # y = mx + b
        sum_x = sum(x)
        sum_y = sum(y)
        sum_xy = sum(xi * yi for xi, yi in zip(x, y))
        sum_xx = sum(xi * xi for xi in x)

        m = (n * sum_xy - sum_x * sum_y) / (n * sum_xx - sum_x * sum_x) if n * sum_xx != sum_x * sum_x else 0
        b = (sum_y - m * sum_x) / n

        # Прогноз на 7 дней вперёд
        future_x = n + 7
        predicted_price = m * future_x + b
        
        # Тренд
        trend = 'up' if m > 0.1 else 'down' if m < -0.1 else 'stable'
        
        # Уверенность (по суть R²)
        y_mean = sum_y / n
        ss_tot = sum((yi - y_mean) ** 2 for yi in y)
        ss_res = sum((yi - (m * xi + b)) ** 2 for xi, yi in zip(x, y))
        confidence = max(0, 1 - ss_res / ss_tot) if ss_tot > 0 else 0

        return {
            'predicted': round(max(0, predicted_price), 2),
            'confidence': round(confidence, 2),
            'trend': trend,
            'days_ahead': 7,
        }

# Пример использования
if __name__ == '__main__':
    history = [
        {'date': '2024-06-01', 'price': 95.0},
        {'date': '2024-06-08', 'price': 89.9},
        {'date': '2024-06-15', 'price': 87.5},
        {'date': '2024-06-22', 'price': 85.0},
    ]
    
    predictor = PricePredictor()
    result = predictor.predict(history)
    print(json.dumps(result, ensure_ascii=False, indent=2))
