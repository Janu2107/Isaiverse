import { NavLink, useNavigate } from "react-router-dom"
import { useContext, useState } from "react"
import { AuthContext } from "../context/AuthContext"

const SpotifyLogo = () => (
  <svg viewBox="0 0 167 50" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 0C3.6 0 0 3.6 0 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zm3.7 11.5c-.2.3-.5.4-.8.2-2.2-1.3-4.9-1.6-8.1-.9-.3.1-.6-.1-.7-.4-.1-.3.1-.6.4-.7 3.5-.8 6.5-.5 9 1 .3.2.4.5.2.8zm1-2.3c-.2.3-.6.5-.9.3-2.5-1.5-6.3-2-9.2-1.1-.4.1-.7-.1-.8-.5-.1-.4.1-.7.5-.8 3.3-1 7.5-.5 10.3 1.3.3.2.4.6.1.8zm.1-2.4C9.5 5.1 5.1 5 2.1 5.9c-.4.1-.8-.1-1-.5-.1-.4.1-.8.5-1C5.5 3.5 10.3 3.6 13.8 5.4c.4.2.5.6.3 1-.1.3-.5.5-.8.4z"/>
    <path d="M27.3 12.8c-2.3-.5-2.7-.9-2.7-1.7 0-.7.7-1.2 1.8-1.2 1.1 0 2.2.4 3.3 1.2.1.1.2.1.3.1.2 0 .4-.1.5-.3l.7-1.1c.2-.3.1-.6-.1-.8-1.4-1-3-1.5-4.7-1.5-2.7 0-4.6 1.6-4.6 4 0 2.5 1.6 3.4 4.2 4 2.2.5 2.6.9 2.6 1.7 0 .8-.7 1.3-1.9 1.3-1.4 0-2.6-.5-3.8-1.5-.1-.1-.2-.1-.3-.1-.2 0-.4.1-.5.3l-.8 1.1c-.2.2-.1.6.1.8 1.5 1.2 3.3 1.9 5.2 1.9 2.9 0 4.8-1.6 4.8-4-.1-2.2-1.4-3.3-4.1-3.9zm10.5-5.3c-1.3 0-2.4.5-3.3 1.4V8c0-.4-.3-.7-.7-.7h-1.8c-.4 0-.7.3-.7.7v13.3c0 .4.3.7.7.7h1.8c.4 0 .7-.3.7-.7v-4.2c.9.9 2 1.4 3.3 1.4 2.5 0 4.9-1.9 4.9-5.5 0-3.6-2.4-5.5-4.9-5.5zm2.5 5.5c0 2.1-1.2 3.5-2.9 3.5-1.7 0-2.9-1.5-2.9-3.5 0-2 1.3-3.5 2.9-3.5 1.7 0 2.9 1.4 2.9 3.5zm9.9-5.5c-3.2 0-5.7 2.4-5.7 5.5s2.5 5.5 5.7 5.5 5.7-2.4 5.7-5.5-2.5-5.5-5.7-5.5zm0 8.9c-1.8 0-3.2-1.4-3.2-3.4s1.4-3.4 3.2-3.4c1.8 0 3.2 1.4 3.2 3.4s-1.4 3.4-3.2 3.4zm14.1-8.6h-2c-.4 0-.7.3-.7.7v.6c-.8-.9-2-1.5-3.4-1.5-2.5 0-4.8 2-4.8 5.6 0 3.5 2.3 5.5 4.8 5.5 1.4 0 2.5-.5 3.4-1.5v.5c0 .4.3.7.7.7h2c.4 0 .7-.3.7-.7V8.5c0-.4-.3-.7-.7-.7zm-.7 5.5c0 2-1.2 3.4-2.9 3.4-1.7 0-2.9-1.4-2.9-3.4s1.2-3.4 2.9-3.4c1.7 0 2.9 1.3 2.9 3.4zm9.8-4.7c-.1 0-.2 0-.3-.1-.3-.1-.6-.2-.9-.2-1.1 0-1.9.5-2.5 1.3V8c0-.4-.3-.7-.7-.7h-1.8c-.4 0-.7.3-.7.7v9.7c0 .4.3.7.7.7h1.8c.4 0 .7-.3.7-.7v-4.8c0-1.6.9-2.5 2.1-2.5.3 0 .6.1 1 .2h.1c.3 0 .5-.2.6-.5l.5-1.7c.1-.3-.1-.6-.6-.6zm7.3-.9c-1.3 0-2.5.4-3.5 1V4.5c0-.4-.3-.7-.7-.7h-1.8c-.4 0-.7.3-.7.7v13.2c0 .4.3.7.7.7h1.8c.4 0 .7-.3.7-.7v-.5c1 .8 2.2 1.3 3.5 1.3 2.8 0 5.1-2.2 5.1-5.5s-2.3-5.3-5.1-5.3zm2.6 5.4c0 2-1.2 3.4-2.9 3.4-1.7 0-2.9-1.4-2.9-3.4s1.2-3.4 2.9-3.4c1.7 0 2.9 1.3 2.9 3.4z"/>
  </svg>
)

const HomeIcon = ({ filled }) => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    {filled
      ? <path d="M12.5 3.247a1 1 0 0 0-1 0L4 7.577V20h4.5v-6a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v6H20V7.577l-7.5-4.33z"/>
      : <path d="M13.5 1.515a3 3 0 0 0-3 0L3 5.845a2 2 0 0 0-1 1.732V21a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-6h4v6a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V7.577a2 2 0 0 0-1-1.732l-7.5-4.33zM3 7.577l7.5-4.33 7.5 4.33V20h-4v-6a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6H3V7.577z"/>
    }
  </svg>
)

const SearchIcon = ({ filled }) => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    {filled
      ? <path d="M10.533 1.279c-5.18 0-9.407 4.927-8.917 10.237.44 4.795 4.656 8.5 9.492 8.5.96 0 1.913-.143 2.822-.421L17.396 23h4.213v-4.532l-2.717-2.717c1.445-1.85 2.108-4.2 1.787-6.525-.564-4.08-4.1-7.227-8.146-7.947zm4.63 11.504a5.47 5.47 0 1 1-9.023-5.23 5.47 5.47 0 0 1 9.023 5.23z"/>
      : <path d="M10.533 1.279c-5.18 0-9.407 4.927-8.917 10.237.44 4.795 4.656 8.5 9.492 8.5.888 0 1.76-.118 2.598-.343l3.484 3.484a1 1 0 0 0 .707.293H21a1 1 0 0 0 1-1v-3.808a1 1 0 0 0-.293-.707l-3.315-3.316A9.137 9.137 0 0 0 18.287 12C18.287 6.74 14.3 1.279 10.533 1.279zM3.616 10.443c-.38-4.141 2.921-7.164 6.917-7.164 3.088 0 6.254 4.072 6.254 8.721 0 1.124-.222 2.201-.664 3.192a1 1 0 0 0 .208 1.07l3.469 3.469V21H18l-3.351-3.351a1 1 0 0 0-1.12-.2 7.144 7.144 0 0 1-2.529.463c-3.893 0-7.224-2.937-7.584-6.469z"/>
    }
  </svg>
)

const LibraryIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 2 0v18a1 1 0 0 1-1 1zM15.5 2.134A1 1 0 0 0 14 3v18a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V6.464a1 1 0 0 0-.5-.866l-6-3.464zM9 2a1 1 0 0 0-1 1v18a1 1 0 1 0 2 0V3a1 1 0 0 0-1-1z"/>
  </svg>
)

const PlusIcon = () => (
  <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8z"/>
    <path d="M11.75 8a.75.75 0 0 1-.75.75H8.75V11a.75.75 0 0 1-1.5 0V8.75H5a.75.75 0 0 1 0-1.5h2.25V5a.75.75 0 0 1 1.5 0v2.25H11a.75.75 0 0 1 .75.75z"/>
  </svg>
)

const MOCK_PLAYLISTS = [
  { id: "1", name: "Liked Songs", type: "Playlist", img: null, pinned: true },
  { id: "2", name: "Chill Vibes", type: "Playlist", img: null },
  { id: "3", name: "Tamil Hits", type: "Playlist", img: null },
  { id: "4", name: "AR Rahman", type: "Artist", img: null, round: true },
  { id: "5", name: "Morning Workout", type: "Playlist", img: null },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState("all")

  return (
    <div className="sidebar">
      <div className="sidebar-top">
        <div className="sidebar-logo" onClick={() => navigate("/")}>
          <SpotifyLogo />
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/" end className={({ isActive }) => `sidebar-nav-item ${isActive ? "active" : ""}`}>
            {({ isActive }) => (<><HomeIcon filled={isActive} /><span>Home</span></>)}
          </NavLink>
          <NavLink to="/search" className={({ isActive }) => `sidebar-nav-item ${isActive ? "active" : ""}`}>
            {({ isActive }) => (<><SearchIcon filled={isActive} /><span>Search</span></>)}
          </NavLink>
        </nav>
      </div>

      <div className="sidebar-library">
        <div className="library-header">
          <div className="library-header-left">
            <LibraryIcon />
            <span>Your Library</span>
          </div>
          <div className="library-header-right">
            <button className="icon-btn" title="Create playlist">
              <PlusIcon />
            </button>
          </div>
        </div>

        <div className="library-filter">
          <button className={`filter-chip ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>
            Playlists
          </button>
          <button className={`filter-chip ${filter === "artists" ? "active" : ""}`} onClick={() => setFilter("artists")}>
            Artists
          </button>
          <button className={`filter-chip ${filter === "albums" ? "active" : ""}`} onClick={() => setFilter("albums")}>
            Albums
          </button>
        </div>

        <div className="library-list">
          {MOCK_PLAYLISTS.map(p => (
            <div
              key={p.id}
              className="library-item"
              onClick={() => navigate(`/playlist/${p.id}`)}
            >
              <div
                className={`library-item-img ${p.round ? "round" : ""}`}
                style={{
                  background: p.id === "1"
                    ? "linear-gradient(135deg, #450af5, #8e8ee5)"
                    : `hsl(${parseInt(p.id) * 60}, 50%, 35%)`,
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}
              >
                {p.id === "1" && (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/>
                  </svg>
                )}
              </div>
              <div className="library-item-info">
                <div className="library-item-name">{p.name}</div>
                <div className="library-item-sub">{p.type}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
