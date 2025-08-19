
import React from 'react'
import useGalleryStore from '../store/useGalleryStore'
import { createOrder } from '../services/orders'
import { useNavigate } from 'react-router-dom'

export default function Checkout() {
  const cart = useGalleryStore(s=>s.cart)
  const clearCart = useGalleryStore(s=>s.clearCart)
  const [form, setForm] = React.useState({ name:'', email:'', address:'' })
  const [loading, setLoading] = React.useState(false)
  const navigate = useNavigate()

  const total = cart.reduce((sum, it)=> sum + (it.price || 0), 0)

  const onSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const order = await createOrder({ ...form, total, items: cart, status: 'pending' })
      // имитация переадресации на оплату
      setTimeout(()=>{
        clearCart()
        navigate('/payment-result?status=success&orderId='+order.id)
      }, 1200)
    } catch {
      navigate('/payment-result?status=failed')
    } finally {
      setLoading(false)
    }
  }

  if (cart.length === 0) return <div>Корзина пуста.</div>

  return (
    <section>
      <h1 className="text-2xl font-semibold mb-4">Оформление заказа</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <form onSubmit={onSubmit} className="space-y-3">
          <input className="w-full rounded-2xl border px-3 py-2" placeholder="Имя и фамилия" required
            value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})} />
          <input type="email" className="w-full rounded-2xl border px-3 py-2" placeholder="Email" required
            value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} />
          <textarea className="w-full rounded-2xl border px-3 py-2" placeholder="Адрес доставки" rows="4" required
            value={form.address} onChange={(e)=>setForm({...form, address:e.target.value})} />
          <button className="btn" type="submit" disabled={loading}>{loading ? 'Оплата…' : 'Оплатить'}</button>
        </form>
        <div className="card p-4">
          <div className="font-semibold mb-2">Ваш заказ</div>
          <ul className="space-y-2">
            {cart.map(it => (
              <li key={it.id} className="flex items-center gap-3">
                <img src={it.url} className="w-16 h-12 object-cover rounded-md" />
                <div className="flex-1 text-sm">{it.title}</div>
                <div className="text-sm">{(it.price||0).toLocaleString('ru-RU')} ₽</div>
              </li>
            ))}
          </ul>
          <div className="mt-3 font-semibold">Итого: {total.toLocaleString('ru-RU')} ₽</div>
        </div>
      </div>
    </section>
  )
}
