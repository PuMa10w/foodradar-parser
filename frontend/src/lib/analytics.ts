// Analytics for FoodRadar Moscow
export function trackEvent(event: string, data?: any) {
  // Yandex Metrika
  if (typeof ym !== 'undefined') {
    ym(XXXXXX, 'reachGoal', event)
  }
  
  // Send to backend
  fetch('/api/analytics', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event, data, timestamp: Date.now() }),
  }).catch(() => {})
}

// Common events
export const EVENTS = {
  SEARCH: 'search',
  ADD_TO_CART: 'add_to_cart',
  PRICE_ALERT: 'price_alert',
  STORE_VIEW: 'store_view',
  SHARE: 'share',
}
