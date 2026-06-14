#!/usr/bin/env python3
"""Simple ML Price Forecast - Linear regression for price trends"""

import numpy as np
from sklearn.linear_model import LinearRegression
from typing import List, Dict
from datetime import datetime, timedelta

class PriceForecaster:
    def __init__(self):
        self.model = LinearRegression()
    
    def predict(self, history: List[Dict]) -> Dict[str, any]:
        """Predict next week price based on history"""
        if len(history) < 3:
            return {'trend': 'unknown', 'predicted': None, 'confidence': 0}
        
        # Convert dates to days
        days = np.array([(datetime.fromisoformat(h['date']) - datetime.now()).days for h in history]).reshape(-1, 1)
        prices = np.array([h['price'] for h in history])
        
        # Fit model
        self.model.fit(days, prices)
        
        # Predict 7 days ahead
        future_day = days.max() + 7
        predicted_price = self.model.predict([[future_day]])[0]
        
        trend = 'down' if self.model.coef_[0] < 0 else 'up'
        confidence = min(0.9, len(history) / 10)  # 3 points = 30%, 10+ = 90%
        
        return {
            'trend': trend,
            'predicted': round(predicted_price, 2),
            'confidence': round(confidence, 2),
            'change': self.model.coef_[0],  # price change per day
        }

    def analyze_real_deal(self, current_price: float, predicted_price: float, old_price: float) -> str:
        """Analyze if it's a real deal or inflated"""
        if old_price and current_price < old_price * 0.85:
            return "🎯 Реальная скидка"
        if predicted_price and predicted_price < current_price:
            savings = ((current_price - predicted_price) / current_price * 100)
            if savings > 10:
                return f"💰 Лучше ждать (-{savings:.0f}% ожидается)"
        return "✅ Цена в норме"

# Usage
if __name__ == "__main__":
    forecaster = PriceForecaster()
    history = [
        {'date': '2024-06-01', 'price': 95.0},
        {'date': '2024-06-08', 'price': 89.9},
        {'date': '2024-06-15', 'price': 87.5},
    ]
    forecast = forecaster.predict(history)
    print(f"Trend: {forecast}")
