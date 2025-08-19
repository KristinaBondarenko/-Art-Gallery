
import React from 'react'
import { Heart, ShoppingCart, User } from 'lucide-react'
import IconButton from './IconButton'
import LanguageToggle from './LanguageToggle'
import { useTranslation } from 'react-i18next'
import useGalleryStore from '../store/useGalleryStore'

const phone = import.meta.env.VITE_PHONE_NUMBER || '+1 (234) 567-89-00'
const siteName = import.meta.env.VITE_SITE_NAME || 'Art Gallery'

export default function Header() {
  const { t } = useTranslation()
  const favoritesCount = useGalleryStore(s => s.favorites.length)
  const cartCount = useGalleryStore(s => s.cart.length)

  return (
    <header className="bg-gray-50 border-b">
      <div className="container py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-600">{phone}</div>
          <div className="font-semibold text-lg">{siteName}</div>
        </div>
        <div className="flex items-center gap-2">
          <IconButton title={t('header.account')}><User className="h-5 w-5"/></IconButton>
          <a href="/favorites" className="btn h-10 w-10 p-0 rounded-full border-none" title={t('header.favorites')}>
            <Heart className="h-5 w-5" />
            {favoritesCount > 0 && <span className="sr-only">{favoritesCount}</span>}
          </a>
          <a href="/cart" className="btn h-10 w-10 p-0 rounded-full border-none" title={t('header.cart')}>
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && <span className="sr-only">{cartCount}</span>}
          </a>
          <LanguageToggle />
        </div>
      </div>
    </header>
  )
}
