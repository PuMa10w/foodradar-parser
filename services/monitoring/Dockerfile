FROM python:3.11-slim

WORKDIR /app
COPY services/monitoring/src/agent.py .
COPY services/monitoring/requirements.txt .

RUN pip install -r requirements.txt

EXPOSE 8000
CMD ["python", "agent.py"]
