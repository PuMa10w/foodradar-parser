// Mapbox/OpenStreetMap конфигурация
export const MOSCOW_CENTER = [37.6173, 55.7558] // Москва координаты

export const MAP_CONFIG = {
  style: 'https://demotiles.maplibre.org/style.json', // Бесплатный стиль
  maxZoom: 18,
  minZoom: 9,
}

// Генерация tile URL для OSM
export const TILE_URL = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
