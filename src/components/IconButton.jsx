
import React from 'react'
export default function IconButton({ title, onClick, children, badge }) {
  return (
    <button title={title} onClick={onClick}
      className="relative btn h-10 w-10 p-0 rounded-full border-none">
      {children}
      {badge > 0 && (
        <span className="absolute -top-1 -right-1 text-xs px-1.5 py-0.5 bg-black text-white rounded-full">{badge}</span>
      )}
    </button>
  )
}
