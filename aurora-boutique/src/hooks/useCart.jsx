import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'aurora-cart-v1'

export function CartProvider({ children }) {
  const [cartOpen, setCartOpen] = useState(false)
  const [items, setItems] = useState(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]')
      return Array.isArray(saved) ? saved.filter(item => item?.id && Number(item.quantity) > 0) : []
    } catch { return [] }
  })
  useEffect(() => {
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items)) } catch { /* Storage can be unavailable in private browsing. */ }
  }, [items])

  const addItem = useCallback((product, quantity = 1, variant = '') => {
    const amount = Math.max(1, Math.floor(Number(quantity) || 1))
    const cartKey = `${product.id}::${variant}`
    setItems(current => {
      const found = current.find(item => (item.cartKey || `${item.id}::${item.variant || ''}`) === cartKey)
      return found
        ? current.map(item => (item.cartKey || `${item.id}::${item.variant || ''}`) === cartKey ? { ...item, quantity: item.quantity + amount } : item)
        : [...current, { ...product, variant, cartKey, quantity: amount }]
    })
  }, [])
  const removeItem = useCallback(cartKey => setItems(current => current.filter(item => (item.cartKey || `${item.id}::${item.variant || ''}`) !== cartKey)), [])
  const updateQuantity = useCallback((cartKey, quantity) => setItems(current => quantity <= 0
    ? current.filter(item => (item.cartKey || `${item.id}::${item.variant || ''}`) !== cartKey)
    : current.map(item => (item.cartKey || `${item.id}::${item.variant || ''}`) === cartKey ? { ...item, quantity: Math.floor(quantity) } : item)), [])
  const clearCart = () => setItems([])
  const total = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items])
  const count = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items])
  const openCart = useCallback(() => setCartOpen(true), [])
  const closeCart = useCallback(() => setCartOpen(false), [])

  return <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, total, count, cartOpen, openCart, closeCart }}>{children}</CartContext.Provider>
}
export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart deve ser usado dentro de CartProvider')
  return context
}
