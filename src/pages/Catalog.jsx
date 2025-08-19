
import React from 'react'
import { getImages } from '../services/images'
import ArtCard from '../components/ArtCard'
import FiltersPanel from '../components/FiltersPanel'
import SortBar from '../components/SortBar'
import ImageModal from '../components/ImageModal'
import Pagination from '../components/Pagination'
import useGalleryStore from '../store/useGalleryStore'

export default function Catalog() {
  const [items, setItems] = React.useState([])
  const [total, setTotal] = React.useState(0)
  const [page, setPage] = React.useState(1)
  const [selected, setSelected] = React.useState(null)
  const [openFilter, setOpenFilter] = React.useState(false)
  const [filters, setFilters] = React.useState({ category: '', author: '' })
  const [sortKey, setSortKey] = React.useState('price')
  const [order, setOrder] = React.useState('desc')
  const query = useGalleryStore(s=>s.query)
  const perPage = 12

  const fetchData = React.useCallback(()=>{
    const params = { _page: page, _limit: perPage }
    if (filters.category) params.category = filters.category
    if (filters.author) params.author = filters.author
    if (query) params.q = query
    params._sort = sortKey
    params._order = order
    getImages(params).then(({data, total})=>{ setItems(data); setTotal(total) })
  }, [page, filters, sortKey, order, query])

  React.useEffect(()=>{ fetchData() }, [fetchData])

  const categories = ['Пейзаж','Портрет','Абстракция','Натюрморт']
  const authors = ['Фомина Виктория','Русаков Денис','Черепанова Мария','Проказова Анна']

  const onSortChange = (key, ord) => { setSortKey(key); setOrder(ord); setPage(1) }

  return (
    <section>
      <div className="flex items-center justify-between gap-4 mb-2">
        <FiltersPanel
          open={openFilter}
          setOpen={setOpenFilter}
          categories={categories}
          authors={authors}
          selected={filters}
          onChange={(f)=>{ setFilters(f); setPage(1) }}
        />
        <SortBar sortKey={sortKey} order={order} onChange={onSortChange} />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {items.map(it => <ArtCard key={it.id} item={it} onOpen={setSelected} />)}
      </div>

      <Pagination page={page} total={total} perPage={perPage} onChange={setPage} />
      <ImageModal item={selected} onClose={()=>setSelected(null)} />
    </section>
  )
}
