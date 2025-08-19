
import React from 'react'
import { useTranslation } from 'react-i18next'
import { subscribeEmail } from '../services/subscriptions'

export default function Footer() {
  const { t } = useTranslation()
  const [email, setEmail] = React.useState('')
  const [status, setStatus] = React.useState(null)

  const onSubmit = async (e) => {
    e.preventDefault()
    try {
      await subscribeEmail(email)
      setStatus('ok')
      setEmail('')
    } catch (e) {
      setStatus('err')
    }
  }

  return (
    <footer className="bg-gray-50 border-t mt-8">
      <div className="container py-8 grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold mb-2">© {new Date().getFullYear()} Art Gallery</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li><a className="link" href="/">Главная</a></li>
            <li><a className="link" href="/catalog">Каталог</a></li>
            <li><a className="link" href="/artists">Художники</a></li>
            <li><a className="link" href="/news">Новости</a></li>
          </ul>
        </div>
        <form onSubmit={onSubmit} className="max-w-md">
          <div className="font-medium mb-2">{t('footer.subscribeTitle')}</div>
          <div className="flex gap-2">
            <input
              type="email"
              required
              placeholder={t('footer.email')}
              className="flex-1 rounded-2xl border border-gray-300 px-3 py-2"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />
            <button className="btn" type="submit">{t('footer.subscribe')}</button>
          </div>
          {status === 'ok' && <div className="text-sm text-green-600 mt-2">Спасибо! Вы подписаны.</div>}
          {status === 'err' && <div className="text-sm text-red-600 mt-2">Упс… попробуйте снова.</div>}
        </form>
      </div>
    </footer>
  )
}
