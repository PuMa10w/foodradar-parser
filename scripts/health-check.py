#!/usr/bin/env python3
"""Health check for all services"""
import requests
import sys

services = [
    ('Frontend', 'http://localhost:3000/api/health'),
    ('Backend', 'http://localhost:4000/health'),
    ('PostgreSQL', 'http://localhost:5432'),
]

errors = []
for name, url in services:
    try:
        r = requests.get(url, timeout=5)
        print(f"✅ {name}: OK")
    except Exception as e:
        errors.append(f"❌ {name}: {e}")
        print(errors[-1])

if errors:
    sys.exit(1)
print("All services healthy!")
