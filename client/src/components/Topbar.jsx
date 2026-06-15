import { useNavigate, useLocation, useSearchParams } from "react-router-dom"
import { useContext, useEffect, useRef, useState } from "react"
import { AuthContext } from "../context/AuthContext"

const BackIcon = () => (<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M15.957 2.793a1 1 0 0 1 0 1.414L8.164 12l7.793 7.793a1 1 0 1 1-1.414 1.414L5.336 12l9.207-9.207a1 1 0 0 1 1.414 0z"/></svg>)
const ForwardIcon = () => (<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M8.043 2.793a1 1 0 0 0 0 1.414L15.836 12l-7.793 7.793a1 1 0 1 0 1.414 1.414L18.664 12 9.457 2.793a1 1 0 0 0-1.414 0z"/></svg>)
const SearchIcon = () => (<svg viewBox="0 0 24 24"><path d="M10.533 1.279c-5.18 0-9.407 4.927-8.917 10.237.44 4.795 4.656 8.5 9.492 8.5.888 0 1.76-.118 2.598-.343l3.484 3.484a1 1 0 0 0 .707.293H21a1 1 0 0 0 1-1v-3.808a1 1 0 0 0-.293-.707l-3.315-3.316A9.137 9.137 0 0 0 18.287 12C18.287 6.74 14.3 1.279 10.533 1.279zM3.616 10.443c-.38-4.141 2.921-7.164 6.917-7.164 3.088 0 6.254 4.072 6.254 8.721 0 1.124-.222 2.201-.664 3.192a1 1 0 0 0 .208 1.07l3.469 3.469V21H18l-3.351-3.351a1 1 0 0 0-1.12-.2 7.144 7.144 0 0 1-2.529.463c-3.893 0-7.224-2.937-7.584-6.469z"/></svg>)

export default function Topbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useContext(AuthContext)
  const [scrolled, setScrolled] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const isSearch = location.pathname === "/search"

  useEffect(() => {
    const el = document.querySelector(".page-content")
    if (!el) return
    const handler = () => setScrolled(el.scrollTop > 30)
    el.addEventListener("scroll", handler)
    return () => el.removeEventListener("scroll", handler)
  }, [location])

  const goToSearch = () => {
    if (location.pathname !== "/search") navigate("/search")
  }

  return (
    <div className={`topbar ${scrolled ? "scrolled" : ""}`}>
      <div className="topbar-nav">
        <button className="topbar-nav-btn" onClick={() => navigate(-1)}><BackIcon /></button>
        <button className="topbar-nav-btn" onClick={() => navigate(1)}><ForwardIcon /></button>
      </div>

      {/* Clickable search pill — clicking navigates to search page */}
      {!isSearch && (
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <div onClick={goToSearch} style={{ maxWidth: 364, width: "100%", position: "relative", cursor: "pointer" }}>
            <div style={{
              background: "#fff", borderRadius: 500, padding: "10px 14px 10px 40px",
              fontSize: 14, color: "#777", userSelect: "none",
              display: "flex", alignItems: "center"
            }}>
              <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", display: "flex" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#000"><path d="M10.533 1.279c-5.18 0-9.407 4.927-8.917 10.237.44 4.795 4.656 8.5 9.492 8.5.888 0 1.76-.118 2.598-.343l3.484 3.484a1 1 0 0 0 .707.293H21a1 1 0 0 0 1-1v-3.808a1 1 0 0 0-.293-.707l-3.315-3.316A9.137 9.137 0 0 0 18.287 12C18.287 6.74 14.3 1.279 10.533 1.279zM3.616 10.443c-.38-4.141 2.921-7.164 6.917-7.164 3.088 0 6.254 4.072 6.254 8.721 0 1.124-.222 2.201-.664 3.192a1 1 0 0 0 .208 1.07l3.469 3.469V21H18l-3.351-3.351a1 1 0 0 0-1.12-.2 7.144 7.144 0 0 1-2.529.463c-3.893 0-7.224-2.937-7.584-6.469z"/></svg>
              </span>
              What do you want to play?
            </div>
          </div>
        </div>
      )}

      <div style={{ flex: 1 }} />

      <div className="topbar-right">
        {!user ? (
          <>
            <button className="topbar-btn" onClick={() => navigate("/register")}>Sign up</button>
            <button className="topbar-btn primary" onClick={() => navigate("/login")}>Log in</button>
          </>
        ) : (
          <div style={{ position: "relative" }}>
            <div className="user-avatar" onClick={() => setShowUserMenu(p => !p)} title={user.name}>
              {user.name?.[0]?.toUpperCase() || "U"}
            </div>
            {showUserMenu && (
              <div style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, background: "#282828", borderRadius: 4, padding: 4, minWidth: 196, boxShadow: "0 16px 24px rgba(0,0,0,0.3)", zIndex: 999 }}>
                {[
                  { label: "Account" }, { label: "Profile" }, { label: "Settings" }, { label: null },
                  { label: "Log out", action: () => { logout(); setShowUserMenu(false) } },
                ].map((item, i) => item.label === null
                  ? <div key={i} style={{ height: 1, background: "#3E3E3E", margin: "4px 0" }} />
                  : <button key={i} onClick={item.action || (() => setShowUserMenu(false))} style={{ width: "100%", background: "none", border: "none", color: "#fff", padding: "12px 16px", textAlign: "left", cursor: "pointer", fontSize: 14, fontFamily: "inherit", borderRadius: 2, fontWeight: 500, display: "block" }}
                      onMouseEnter={e => e.target.style.background = "#3E3E3E"}
                      onMouseLeave={e => e.target.style.background = "none"}>
                      {item.label}
                    </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
