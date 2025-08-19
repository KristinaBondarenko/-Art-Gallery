
import React from 'react'
import { Filter } from 'lucide-react'

export default function FiltersPanel({ open, setOpen, categories, authors, selected, onChange }) {
  return (
    <div className="mb-4">
      <button className="inline-flex items-center gap-2 text-sm" onClick={()=>setOpen(!open)}>
        Показать фильтр <Filter className="h-4 w-4" />
      </button>
      {open && (
        <div className="mt-3 p-4 border rounded-2xl grid sm:grid-cols-2 gap-3">
          <div>
            <div className="text-xs text-gray-500 mb-1">Категория</div>
            <select
              value={selected.category}
              onChange={(e)=>onChange({...selected, category: e.target.value})}
              className="w-full rounded-2xl border border-gray-300 px-3 py-2"
            >
              <option value="">Все</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-1">Художник</div>
            <select
              value={selected.author}
              onChange={(e)=>onChange({...selected, author: e.target.value})}
              className="w-full rounded-2xl border border-gray-300 px-3 py-2"
            >
              <option value="">Все</option>
              {authors.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>
        </div>
      )}
    </div>
  )
}
