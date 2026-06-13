import json
from http.server import HTTPServer, BaseHTTPRequestHandler

class MockAPI(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/api/products/search?q=молоко':
            self.send_json([
                {"id": "1", "name": "Молоко 3,2% 1л", "price": 89.9, "store": "pyaterochka"},
                {"id": "2", "name": "Молоко 3,2% 1л", "price": 79.9, "store": "magnit"},
            ])
        elif self.path == '/api/stores':
            self.send_json([
                {"name": "Пятёрочка", "rating": 4.2, "product_count": 5000},
                {"name": "Магнит", "rating": 3.9, "product_count": 8000},
            ])
        else:
            self.send_json({"status": "ok"})

    def send_json(self, data):
        self.send_response(200)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        self.wfile.write(json.dumps(data).encode())

HTTPServer(('localhost', 9000), MockAPI).serve_forever()
