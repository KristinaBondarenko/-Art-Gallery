
import api from './api'

export const getImages = async (params={}) => {
  const res = await api.get('/images', { params })
  const total = Number(res.headers['x-total-count'] || res.data.length || 0)
  return { data: res.data, total }
}

export const createImage = async (payload) => {
  const res = await api.post('/images', payload)
  return res.data
}

export const deleteImage = async (id) => {
  await api.delete(`/images/${id}`)
  return true
}
