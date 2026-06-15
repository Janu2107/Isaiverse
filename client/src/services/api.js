import axios from "axios"

// Your existing backend
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 10000,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("isaiverse_token")
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export default api

// JioSaavn API — no key needed, totally free
export const saavnApi = axios.create({
  baseURL: "https://saavn.dev/api",
  timeout: 15000,
})