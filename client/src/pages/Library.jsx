import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

export default function Library() {
  const { user } = useContext(AuthContext)

  return (
    <div className="fade-in" style={{ paddingBottom: 40 }}>
      <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 24 }}>Your Library</h1>
      <div className="empty-state">
        <svg viewBox="0 0 24 24">
          <path d="M3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v18a1 1 0 0 1-1 1zM15.5 2.134A1 1 0 0 0 14 3v18a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V6.464a1 1 0 0 0-.5-.866l-6-3.464zM9 2a1 1 0 0 0-1 1v18a1 1 0 1 0 2 0V3a1 1 0 0 0-1-1z"/>
        </svg>
        <h3>Create your first playlist</h3>
        <p>It's easy, we'll help you</p>
        <button className="btn-green" style={{ width: "auto", padding: "12px 32px", marginTop: 16 }}>
          Create playlist
        </button>
      </div>
    </div>
  )
}
