
import React from 'react'
import { createImage } from '../services/images'

export default function AddImage() {
  const [form, setForm] = React.useState({ title:'', url:'', category:'Пейзаж', price: 0 })

  const onSubmit = async (e) => {
    e.preventDefault()
    await createImage({ ...form, date: new Date().toISOString(), featured: true })
    alert('Добавлено!')
    setForm({ title:'', url:'', category:'Пейзаж', price: 0 })
  }

  return (
    <section>
      <h1 className="text-2xl font-semibold mb-4">Добавить картину</h1>
      <form onSubmit={onSubmit} className="max-w-md space-y-3">
        <input className="w-full rounded-2xl border px-3 py-2" placeholder="Название"
          value={form.title} onChange={(e)=>setForm({...form, title:e.target.value})} required />
        <input className="w-full rounded-2xl border px-3 py-2" placeholder="Ссылка на изображение"
          value={form.url} onChange={(e)=>setForm({...form, url:e.target.value})} required />
        <select className="w-full rounded-2xl border px-3 py-2"
          value={form.category} onChange={(e)=>setForm({...form, category:e.target.value})}>
          <option>Пейзаж</option>
          <option>Портрет</option>
          <option>Абстракция</option>
          <option>Натюрморт</option>
        </select>
        <input type="number" className="w-full rounded-2xl border px-3 py-2" placeholder="Цена"
          value={form.price} onChange={(e)=>setForm({...form, price:Number(e.target.value)})} />
        <button className="btn" type="submit">Сохранить</button>
      </form>
    </section>
  )
}
