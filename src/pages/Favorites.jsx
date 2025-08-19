
import React from 'react'
import useGalleryStore from '../store/useGalleryStore'
import ImageGrid from '../components/ImageGrid'
import ImageModal from '../components/ImageModal'

export default function Favorites() {
  const items = useGalleryStore(s=>s.favorites)
  const [selected, setSelected] = React.useState(null)
  return (
    <section>
      <h1 className="text-2xl font-semibold mb-4">Избранное</h1>
      <ImageGrid items={items} onOpen={setSelected} />
      <ImageModal item={selected} onClose={()=>setSelected(null)} />
    </section>
  )
}
