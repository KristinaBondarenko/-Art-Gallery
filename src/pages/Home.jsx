
import React from 'react'
import { getImages } from '../services/images'
import ImageGrid from '../components/ImageGrid'
import ImageModal from '../components/ImageModal'
import Pagination from '../components/Pagination'

export default function Home() {
  const [items, setItems] = React.useState([])
  const [total, setTotal] = React.useState(0)
  const [page, setPage] = React.useState(1)
  const [selected, setSelected] = React.useState(null)
  const perPage = 8

  React.useEffect(()=>{
    getImages({ _page: page, _limit: perPage, featured: true }).then(({data, total})=>{
      setItems(data)
      setTotal(total)
    })
  }, [page])

  return (
    <section>
      <h1 className="text-2xl font-semibold mb-4">Рекомендации</h1>
      <ImageGrid items={items} onOpen={setSelected} />
      <Pagination page={page} total={total} perPage={perPage} onChange={setPage} />
      <ImageModal item={selected} onClose={()=>setSelected(null)} />
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        <div className="card p-4">
          <h2 className="font-semibold mb-2">О нас</h2>
          <p className="text-sm text-gray-600">Онлайн-галерея современного искусства. Мы собираем лучших художников и их работы в одном месте.</p>
        </div>
        <div className="card p-4">
          <h2 className="font-semibold mb-2">Отзывы</h2>
          <p className="text-sm text-gray-600">“Очень удобный каталог и приятный дизайн!” — Анна</p>
        </div>
        <div className="card p-4">
          <h2 className="font-semibold mb-2">Контакты</h2>
          <p className="text-sm text-gray-600">Email: hello@example.com<br/>Телефон: +1 (234) 567-89-00</p>
        </div>
      </div>
    </section>
  )
}
