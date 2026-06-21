import api from './axiosInstance'

export const getCourses = () => api.get('/courses')
export const getCourseBySlug = (slug) => api.get(`/courses/${slug}`)