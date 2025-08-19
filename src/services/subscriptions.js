
import api from './api'

export const subscribeEmail = async (email) => {
  if (!email) throw new Error('email')
  const res = await api.post('/subscriptions', { email, createdAt: new Date().toISOString() })
  return res.data
}
