import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { useContext } from "react"
import Sidebar from "./components/Sidebar"
import Player from "./components/Player"
import Topbar from "./components/Topbar"
import Home from "./pages/Home"
import Search from "./pages/Search"
import Library from "./pages/Library"
import PlaylistPage from "./pages/PlaylistPage"
import AlbumPage from "./pages/AlbumPage"
import ArtistPage from "./pages/ArtistPage"
import Login from "./pages/Login"
import Register from "./pages/Register"
import { AuthContext } from "./context/AuthContext"
import { PlayerProvider } from "./context/PlayerContext"
import "./index.css"

function ProtectedRoute({ children }) {
  const { user } = useContext(AuthContext)
  return user ? children : <Navigate to="/login" />
}

function AppLayout() {
  return (
    <PlayerProvider>
      <div className="app-container">
        <Sidebar />
        <div className="main-content">
          <Topbar />
          <div className="page-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/library" element={<ProtectedRoute><Library /></ProtectedRoute>} />
              <Route path="/playlist/:id" element={<PlaylistPage />} />
              <Route path="/album/:id" element={<AlbumPage />} />
              <Route path="/artist/:id" element={<ArtistPage />} />
            </Routes>
          </div>
        </div>
        <Player />
      </div>
    </PlayerProvider>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/*" element={<AppLayout />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
