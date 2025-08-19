
import React from 'react'

export default function Filters({ categories, selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={()=>onSelect('')}
        className={"btn " + (selected==='' ? 'bg-gray-900 text-white' : '')}>
        Все
      </button>
      {categories.map(cat => (
        <button key={cat}
          onClick={()=>onSelect(cat)}
          className={"btn " + (selected===cat ? 'bg-gray-900 text-white' : '')}>
          {cat}
        </button>
      ))}
    </div>
  )
}
