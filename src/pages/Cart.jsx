
import React from 'react'
import useGalleryStore from '../store/useGalleryStore'
import { Link } from 'react-router-dom'

export default function Cart() {
  const cart = useGalleryStore(s=>s.cart)
  const removeFromCart = useGalleryStore(s=>s.removeFromCart)
  const total = cart.reduce((sum, it)=> sum + (it.price || 0), 0)

  return (
    <section>
      <h1 className="text-2xl font-semibold mb-4">Корзина</h1>
      <div className="space-y-3">
        {cart.map(it => (
          <div key={it.id} className="card p-3 flex items-center gap-4">
            <img src={it.url} alt={it.title} className="w-20 h-16 object-cover rounded-md" />
            <div className="flex-1">
              <div className="font-medium">{it.title}</div>
              <div className="text-sm text-gray-500">{it.price ? it.price.toLocaleString('ru-RU') + ' ₽' : ''}</div>
            </div>
            <button className="btn" onClick={()=>removeFromCart(it.id)}>Удалить</button>
          </div>
        ))}
        {cart.length===0 && <div className="text-gray-500">Корзина пуста.</div>}
      </div>
      {cart.length>0 && (
        <div className="mt-6 flex items-center justify-between">
          <div className="font-semibold">Итого: {total.toLocaleString('ru-RU')} ₽</div>
          <Link className="btn" to="/checkout">Оформить заказ</Link>
        </div>
      )}
    </section>
  )
}
