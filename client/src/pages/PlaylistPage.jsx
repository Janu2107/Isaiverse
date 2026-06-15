import { useParams } from "react-router-dom"
import { useContext, useEffect, useState } from "react"
import { PlayerContext } from "../context/PlayerContext"
import SongRow from "../components/SongRow"
import { searchSongs, getSongsByLanguage } from "../services/saavn"

const PLAYLIST_META = {
  f1: { name: "Liked Songs",       color: "linear-gradient(135deg,#450af5,#8e8ee5)", query: null,          desc: "Your liked songs" },
  f2: { name: "Top Tamil Hits",    color: "linear-gradient(135deg,#148a08,#1DB954)", query: () => getSongsByLanguage("tamil", 30),  desc: "The hottest Tamil songs right now" },
  f3: { name: "Chill Vibes",       color: "linear-gradient(135deg,#0D73EC,#054a8c)", query: () => searchSongs("chill lofi relaxing", 30), desc: "Relax and unwind" },
  f4: { name: "Morning Energy",    color: "linear-gradient(135deg,#E96204,#c85000)", query: () => searchSongs("morning energy feel good", 30), desc: "Start your day right" },
  f5: { name: "Late Night Study",  color: "linear-gradient(135deg,#1E3264,#0d1f3c)", query: () => searchSongs("study focus lofi", 30), desc: "Focus music for late nights" },
  f6: { name: "Workout Mix",       color: "linear-gradient(135deg,#E91429,#8a0010)", query: () => searchSongs("workout gym energy", 30), desc: "Push your limits" },
}

export default function PlaylistPage() {
  const { id } = useParams()
  const { playSong, currentSong, isPlaying, togglePlay, liked } = useContext(PlayerContext)
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const meta = PLAYLIST_META[id] || { name: "Playlist", color: "#535353", query: () => searchSongs("hits 2024", 30), desc: "" }

  useEffect(() => {
    setLoading(true)
    // Liked songs playlist — show liked songs only
    if (id === "f1") {
      setLoading(false)
      return
    }
    if (meta.query) {
      meta.query().then(setSongs).catch(() => {}).finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [id])

  // For liked songs, show songs from PlayerContext liked set
  // (we can't retrieve them here because liked is a Set of IDs — show empty state with message)
  const displaySongs = id === "f1" ? [] : songs

  const isPlaylistPlaying = displaySongs.some(s => s._id === currentSong?._id) && isPlaying
  const handlePlayAll = () => {
    if (!displaySongs.length) return
    isPlaylistPlaying ? togglePlay() : playSong(displaySongs[0], displaySongs)
  }

  const totalSec = displaySongs.reduce((a, s) => a + (s.duration || 0), 0)
  const totalFmt = totalSec > 3600
    ? `${Math.floor(totalSec / 3600)} hr ${Math.floor((totalSec % 3600) / 60)} min`
    : `${Math.floor(totalSec / 60)} min`

  return (
    <div className="fade-in">
      <div style={{ background: meta.color, padding: "80px 24px 24px", display: "flex", alignItems: "flex-end", gap: 24 }}>
        <div style={{ width: 220, height: 220, borderRadius: 4, flexShrink: 0, background: meta.color, boxShadow: "0 4px 60px rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {id === "f1"
            ? <svg width="80" height="80" viewBox="0 0 24 24" fill="rgba(255,255,255,0.8)"><path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/></svg>
            : <svg width="80" height="80" viewBox="0 0 24 24" fill="rgba(255,255,255,0.4)"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
          }
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Playlist</div>
          <h1 style={{ fontSize: "clamp(32px,5vw,72px)", fontWeight: 900, lineHeight: 1, marginBottom: 12 }}>{meta.name}</h1>
          {meta.desc && <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", marginBottom: 8 }}>{meta.desc}</p>}
          <div style={{ display: "flex", gap: 4, fontSize: 13, color: "rgba(255,255,255,0.7)", alignItems: "center" }}>
            <strong style={{ color: "#fff" }}>Isaiverse</strong>
            <span>•</span>
            <span>{displaySongs.length} songs</span>
            {totalSec > 0 && <><span>,</span><span style={{ color: "var(--sp-gray)" }}>{totalFmt}</span></>}
          </div>
        </div>
      </div>

      <div style={{ padding: "24px", background: "linear-gradient(to bottom, rgba(0,0,0,0.5), transparent 300px)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <button className="play-big-btn" onClick={handlePlayAll} disabled={loading || !displaySongs.length}>
            {isPlaylistPlaying
              ? <svg viewBox="0 0 24 24" width="24" height="24" fill="#000"><path d="M5.7 3a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7H5.7zm10 0a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7h-2.6z"/></svg>
              : <svg viewBox="0 0 24 24" width="24" height="24" fill="#000" style={{ marginLeft: 3 }}><path d="M7.05 3.606l13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"/></svg>
            }
          </button>
        </div>

        {loading ? (
          Array.from({ length: 8 }).map((_, i) => (
            <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: "8px 0" }}>
              <div className="skeleton" style={{ width: 40, height: 40, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div className="skeleton" style={{ height: 14, width: "60%", marginBottom: 6 }} />
                <div className="skeleton" style={{ height: 12, width: "40%" }} />
              </div>
            </div>
          ))
        ) : displaySongs.length === 0 ? (
          <div className="empty-state">
            <svg viewBox="0 0 24 24"><path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/></svg>
            <h3>{id === "f1" ? "Songs you like will appear here" : "No songs in this playlist"}</h3>
            <p>{id === "f1" ? "Save songs by clicking the heart icon." : "Check back later."}</p>
          </div>
        ) : (
          <div className="song-table">
            <div className="song-table-header"><span>#</span><span>Title</span><span>Album</span><span>Date added</span><span style={{ textAlign: "right" }}>⏱</span></div>
            {displaySongs.map((song, i) => <SongRow key={song._id} song={song} index={i} songList={displaySongs} />)}
          </div>
        )}
      </div>
    </div>
  )
}
