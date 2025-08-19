
import React from 'react'

export default function Pagination({ page, total, perPage, onChange }) {
  const pages = Math.ceil(total / perPage) || 1
  if (pages <= 1) return null
  const nums = Array.from({length: pages}, (_,i)=>i+1)
  return (
    <div className="flex gap-2 items-center justify-center mt-6">
      {nums.map(n => (
        <button key={n}
          onClick={()=>onChange(n)}
          className={"btn px-3 py-1 text-sm " + (n===page ? 'bg-gray-900 text-white' : '')}>
          {n}
        </button>
      ))}
    </div>
  )
}
