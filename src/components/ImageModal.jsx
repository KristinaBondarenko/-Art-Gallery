
import React from 'react'

export default function ImageModal({ item, onClose }) {
  React.useEffect(()=>{
    const onKey = (e)=> e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return ()=> window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!item) return null
  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden" onClick={e=>e.stopPropagation()}>
        <img src={item.url} alt={item.title} className="w-full object-contain max-h-[80vh] bg-gray-50" />
        <div className="p-4 flex items-center justify-between">
          <div>
            <div className="font-semibold">{item.title}</div>
            <div className="text-sm text-gray-500">{item.category}</div>
          </div>
          <button className="btn" onClick={onClose}>Закрыть</button>
        </div>
      </div>
    </div>
  )
}
