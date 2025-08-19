
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import useGalleryStore from '../store/useGalleryStore'

export default function NavBar() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const query = useGalleryStore(s => s.query)
  const setQuery = useGalleryStore(s => s.setQuery)

  const onSubmit = (e) => {
    e.preventDefault()
    navigate('/catalog')
  }

  return (
    <nav className="border-b bg-white">
      <div className="container flex items-center gap-6 py-3">
        <Link className="link" to="/">{t('nav.home')}</Link>
        <Link className="link" to="/catalog">{t('nav.catalog')}</Link>
        <Link className="link" to="/artists">{t('nav.artists')}</Link>
        <Link className="link" to="/news">{t('nav.news')}</Link>
        <form onSubmit={onSubmit} className="ml-auto relative flex items-center">
          <input
            className="rounded-2xl border border-gray-300 px-3 py-2 pr-10 focus:outline-none"
            placeholder={t('nav.search')}
            value={query}
            onChange={(e)=>setQuery(e.target.value)}
          />
          <button className="absolute right-2" type="submit" title="Search">
            <Search className="h-4 w-4" />
          </button>
        </form>
      </div>
    </nav>
  )
}
