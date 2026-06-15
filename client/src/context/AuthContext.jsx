import { createContext, useState, useEffect } from "react"
import api from "../services/api"

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem("isaiverse_user")
    const token = localStorage.getItem("isaiverse_token")
    if (stored && token) {
      setUser(JSON.parse(stored))
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`
    }
    setLoading(false)
  }, [])

  const login = (userData, token) => {
    setUser(userData)
    localStorage.setItem("isaiverse_user", JSON.stringify(userData))
    localStorage.setItem("isaiverse_token", token)
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("isaiverse_user")
    localStorage.removeItem("isaiverse_token")
    delete api.defaults.headers.common["Authorization"]
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  )
}
