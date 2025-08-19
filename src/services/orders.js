
import api from './api'

export const createOrder = async (payload) => {
  const res = await api.post('/orders', payload)
  return res.data
}
