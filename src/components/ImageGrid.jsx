
import React from 'react'
import ImageCard from './ImageCard'

export default function ImageGrid({ items, onOpen }) {
  if (!items?.length) return <div className="text-gray-500">Ничего не найдено.</div>
  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {items.map(item => (
        <ImageCard key={item.id} item={item} onClick={()=>onOpen(item)} />
      ))}
    </div>
  )
}
