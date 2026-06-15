import { useParams } from "react-router-dom"
import { useContext, useEffect, useState } from "react"
import { PlayerContext } from "../context/PlayerContext"
import SongRow from "../components/SongRow"
import { getAlbum } from "../services/saavn"

export default function AlbumPage() {
  const { id } = useParams()
  const { playSong, currentSong, isPlaying, togglePlay } = useContext(PlayerContext)
  const [album, setAlbum] = useState(null)
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    getAlbum(id).then(a => {
      setAlbum(a)
      setSongs(a.songs || [])
    }).catch(() => {}).finally(() => setLoading(false))
  }, [id])

  const isAlbumPlaying = songs.some(s => s._id === currentSong?._id) && isPlaying
  const handlePlay = () => {
    if (!songs.length) return
    isAlbumPlaying ? togglePlay() : playSong(songs[0], songs)
  }

  const totalDuration = songs.reduce((acc, s) => acc + (s.duration || 0), 0)
  const fmtTotal = totalDuration > 3600
    ? `${Math.floor(totalDuration / 3600)} hr ${Math.floor((totalDuration % 3600) / 60)} min`
    : `${Math.floor(totalDuration / 60)} min`

  const gradColor = "#5E3C8F"

  return (
    <div className="fade-in">
      <div style={{ background: `linear-gradient(to bottom, ${gradColor}cc, #121212)`, padding: "80px 24px 24px", display: "flex", alignItems: "flex-end", gap: 24 }}>
        <div style={{ width: 220, height: 220, borderRadius: 4, flexShrink: 0, boxShadow: "0 4px 60px rgba(0,0,0,0.5)", overflow: "hidden", background: "#282828" }}>
          {album?.cover
            ? <img src={album.cover} alt={album.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            : <div style={{ width: "100%", height: "100%", background: `linear-gradient(135deg, ${gradColor}, #1a0a2e)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="80" height="80" viewBox="0 0 24 24" fill="rgba(255,255,255,0.35)"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
              </div>
          }
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Album</div>
          <h1 style={{ fontSize: "clamp(28px,4vw,60px)", fontWeight: 900, marginBottom: 12 }}>
            {loading ? <div className="skeleton" style={{ height: 48, width: 300 }} /> : (album?.name || "Album")}
          </h1>
          <div style={{ display: "flex", gap: 6, fontSize: 14, color: "rgba(255,255,255,0.7)", alignItems: "center", flexWrap: "wrap" }}>
            <strong style={{ color: "#fff" }}>{album?.artist || "—"}</strong>
            {album?.year && <><span>•</span><span>{album.year}</span></>}
            <span>•</span><span>{songs.length} songs</span>
            {totalDuration > 0 && <><span>,</span><span style={{ color: "var(--sp-gray)" }}>{fmtTotal}</span></>}
          </div>
        </div>
      </div>

      <div style={{ padding: "24px", background: "linear-gradient(to bottom, rgba(0,0,0,0.4), transparent 200px)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <button className="play-big-btn" onClick={handlePlay} disabled={loading || !songs.length}>
            {isAlbumPlaying
              ? <svg viewBox="0 0 24 24" width="24" height="24" fill="#000"><path d="M5.7 3a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7H5.7zm10 0a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7h-2.6z"/></svg>
              : <svg viewBox="0 0 24 24" width="24" height="24" fill="#000" style={{ marginLeft: 3 }}><path d="M7.05 3.606l13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"/></svg>
            }
          </button>
        </div>

        {loading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: "8px 0" }}>
              <div className="skeleton" style={{ width: 40, height: 40, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div className="skeleton" style={{ height: 14, width: "60%", marginBottom: 6 }} />
                <div className="skeleton" style={{ height: 12, width: "40%" }} />
              </div>
            </div>
          ))
        ) : (
          <div className="song-table">
            <div className="song-table-header"><span>#</span><span>Title</span><span>Album</span><span>Date added</span><span style={{ textAlign: "right" }}>⏱</span></div>
            {songs.map((song, i) => <SongRow key={song._id} song={song} index={i} songList={songs} />)}
          </div>
        )}
      </div>
    </div>
  )
}
