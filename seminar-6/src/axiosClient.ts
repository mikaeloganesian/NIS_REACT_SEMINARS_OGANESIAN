import axios from 'axios'

export const axiosClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
})

axiosClient.interceptors.request.use((config) => {
  config.headers = config.headers ?? {}
  config.headers.Authorization = 'Bearer demo-token'
  return config
})

