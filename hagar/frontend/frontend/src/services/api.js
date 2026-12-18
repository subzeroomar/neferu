import axios from 'axios'

export default axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5002/api',
  withCredentials: true,
  timeout: 10000,
})
