from fastapi import FastAPI
from price-predictor import PricePredictor
import json

app = FastAPI()
predictor = PricePredictor()

@app.post("/predict/{product_id}")
async def predict(product_id: str, history: list):
    return predictor.predict(history)
