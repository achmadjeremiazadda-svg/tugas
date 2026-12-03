export const ORDERS_STORAGE_KEY = 'jelajah-jateng-orders'
export const ORDERS_UPDATED_EVENT = 'jelajah-jateng-orders-updated'

export function getOrders() {
  const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY)
  if (!savedOrders) return []

  try {
    const orders = JSON.parse(savedOrders)
    if (!Array.isArray(orders)) {
      throw new Error('Data pesanan harus berupa daftar.')
    }
    return orders
  } catch (error) {
    throw new Error('Data pesanan tidak dapat dibaca. Periksa penyimpanan browser.', { cause: error })
  }
}

export function saveOrder(order) {
  const orders = getOrders()
  orders.unshift(order)
  localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders))
  window.dispatchEvent(new Event(ORDERS_UPDATED_EVENT))
}
