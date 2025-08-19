
import React from 'react'
import { Heart } from 'lucide-react'
import useGalleryStore from '../store/useGalleryStore'

export default function ImageCard({ item, onClick }) {
  const addFavorite = useGalleryStore(s => s.addFavorite)
  const isFav = useGalleryStore(s => s.favorites.some(f=>f.id===item.id))

  return (
    <div className="card group cursor-pointer" onClick={onClick}>
      <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
        <img src={item.url} alt={item.title} className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform" />
      </div>
      <div className="p-3 flex items-center justify-between">
        <div>
          <div className="font-medium">{item.title}</div>
          <div className="text-sm text-gray-500">{item.category}</div>
        </div>
        <button
          onClick={(e)=>{e.stopPropagation(); addFavorite(item)}}
          className={"btn h-9 w-9 p-0 rounded-full " + (isFav ? 'ring-2 ring-pink-500' : '')}
          title={isFav ? 'В избранном' : 'В избранное'}
        >
          <Heart className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
