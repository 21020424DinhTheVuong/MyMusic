// src/api/client.ts
import axios from 'axios'

const client = axios.create({
  baseURL: 'https://mymusic-g1qw0f758-dinhthevuong12345-4981s-projects.vercel.app/api', // đổi thành URL backend Vercel của bạn
  timeout: 10000,
  headers: {
    'x-vercel-protection-bypass': process.env.EXPO_PUBLIC_VERCEL_AUTOMATION_BYPASS_SECRET,
    // thêm các header mặc định khác ở đây
  },
})

client.interceptors.request.use(
  async (config) => {
    // thêm token vào header
    // const token = await AsyncStorage.getItem('token')
    // if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error),
)

client.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error)
    return Promise.reject(error)
  },
)

export default client
