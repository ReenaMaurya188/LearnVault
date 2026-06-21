import api from './axiosInstance'

export const createOrder = (courseId) => api.post('/orders', { courseId })
export const getMyOrders = () => api.get('/orders')
export const uploadProof = (orderId, formData) =>
  api.post(`/orders/${orderId}/proof`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })