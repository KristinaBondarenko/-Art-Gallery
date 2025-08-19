
import { create } from 'zustand'

const persisted = (key, initial) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? initial } catch { return initial }
}

const useGalleryStore = create((set, get) => ({
  favorites: persisted('favorites', []),
  cart: persisted('cart', []),
  query: '',
  setQuery: (q)=> set({ query: q }),
  addFavorite: (item) => set(state => {
    const exists = state.favorites.some(f => f.id === item.id)
    const next = exists ? state.favorites : [...state.favorites, item]
    localStorage.setItem('favorites', JSON.stringify(next))
    return { favorites: next }
  }),
  removeFavorite: (id) => set(state => {
    const next = state.favorites.filter(f => f.id !== id)
    localStorage.setItem('favorites', JSON.stringify(next))
    return { favorites: next }
  }),
  addToCart: (item) => set(state => {
    const next = [...state.cart, item]
    localStorage.setItem('cart', JSON.stringify(next))
    return { cart: next }
  }),
  removeFromCart: (id) => set(state => {
    const next = state.cart.filter(f => f.id !== id)
    localStorage.setItem('cart', JSON.stringify(next))
    return { cart: next }
  }),
  clearCart: () => set(() => {
    localStorage.setItem('cart', JSON.stringify([]))
    return { cart: [] }
  })
}))

export default useGalleryStore
