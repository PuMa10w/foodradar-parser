FROM python:3.11-slim

WORKDIR /app
COPY scripts/full-universal-scraper.py .
COPY scripts/requirements-scrapers.txt .

RUN pip install -r requirements-scrapers.txt

CMD ["python", "full-universal-scraper.py"]
