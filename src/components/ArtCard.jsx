
import React from 'react'
import { ShoppingBag } from 'lucide-react'
import useGalleryStore from '../store/useGalleryStore'

export default function ArtCard({ item, onOpen }) {
  const addToCart = useGalleryStore(s=>s.addToCart)

  return (
    <div className="group cursor-pointer">
      <div className="relative bg-gray-100 overflow-hidden rounded-md">
        <img src={item.url} alt={item.title} className="w-full h-[260px] object-cover transition-transform group-hover:scale-[1.02]" onClick={()=>onOpen(item)} />
        <button
          className="absolute top-2 right-2 btn h-9 w-9 p-0 rounded-full opacity-0 group-hover:opacity-100"
          title="В корзину"
          onClick={(e)=>{ e.stopPropagation(); addToCart(item) }}
        >
          <ShoppingBag className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-2">
        <div className="text-sm text-gray-700">{item.title}{item.size ? `, ${item.size}` : ''}</div>
        {item.author && (
          <a href={`/artists?name=${encodeURIComponent(item.author)}`} className="text-sm underline underline-offset-2 hover:no-underline">
            {item.author}
          </a>
        )}
        <div className="mt-1"><span className="text-sm text-gray-700">Цена: </span><span className="font-semibold">{(item.price ?? 0).toLocaleString('ru-RU')} руб</span></div>
        <button className="btn mt-2 text-sm" onClick={()=>addToCart(item)}>Купить</button>
      </div>
    </div>
  )
}
