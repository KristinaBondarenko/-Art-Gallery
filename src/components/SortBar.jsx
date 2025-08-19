
import React from 'react'

export default function SortBar({ sortKey, order, onChange }) {
  const toggle = (key) => {
    if (sortKey !== key) return onChange(key, 'desc')
    onChange(key, order === 'desc' ? 'asc' : 'desc')
  }
  const Button = ({label, active, onClick}) => (
    <button
      onClick={onClick}
      className={"inline-flex items-center gap-1 text-sm " + (active ? "font-semibold underline underline-offset-4" : "opacity-80 hover:opacity-100")}>
      {label} {active ? (order === 'asc' ? '↑' : '↓') : ''}
    </button>
  )
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="text-gray-600">Сортировка:</span>
      <Button label="По цене" active={sortKey==='price'} onClick={()=>toggle('price')} />
      <Button label="По дате" active={sortKey==='date'} onClick={()=>toggle('date')} />
    </div>
  )
}
