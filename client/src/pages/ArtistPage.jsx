import { useParams } from "react-router-dom"
import { useContext, useEffect, useState } from "react"
import { PlayerContext } from "../context/PlayerContext"
import MusicCard from "../components/MusicCard"
import SongRow from "../components/SongRow"
import { getArtist } from "../services/saavn"

export default function ArtistPage() {
  const { id } = useParams()
  const { playSong, currentSong, isPlaying, togglePlay } = useContext(PlayerContext)
  const [artist, setArtist] = useState(null)
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [following, setFollowing] = useState(false)
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    setLoading(true)
    getArtist(id).then(a => {
      setArtist(a)
      setSongs(a.topSongs || [])
    }).catch(() => {}).finally(() => setLoading(false))
  }, [id])

  const isArtistPlaying = songs.some(s => s._id === currentSong?._id) && isPlaying
  const handlePlay = () => {
    if (!songs.length) return
    isArtistPlaying ? togglePlay() : playSong(songs[0], songs)
  }

  const coverUrl = artist?.cover
  const displayedSongs = showAll ? songs : songs.slice(0, 5)

  return (
    <div className="fade-in">
      {/* Hero */}
      <div style={{ height: 380, background: coverUrl ? `url(${coverUrl}) center/cover` : "linear-gradient(to bottom, #2a1a4a, #121212)", position: "relative", display: "flex", alignItems: "flex-end", padding: 24, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          {loading
            ? <><div className="skeleton" style={{ height: 20, width: 120, marginBottom: 12 }} /><div className="skeleton" style={{ height: 64, width: 300 }} /></>
            : <>
                <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8, color: "rgba(255,255,255,0.7)" }}>Verified Artist</div>
                <h1 style={{ fontSize: "clamp(36px, 6vw, 80px)", fontWeight: 900, lineHeight: 1, marginBottom: 8 }}>{artist?.name}</h1>
                {artist?.followerCount && (
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)" }}>
                    {Number(artist.followerCount).toLocaleString()} monthly listeners
                  </p>
                )}
              </>
          }
        </div>
      </div>

      <div style={{ padding: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
          <button className="play-big-btn" onClick={handlePlay} disabled={loading || !songs.length}>
            {isArtistPlaying
              ? <svg viewBox="0 0 24 24" width="24" height="24" fill="#000"><path d="M5.7 3a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7H5.7zm10 0a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7h-2.6z"/></svg>
              : <svg viewBox="0 0 24 24" width="24" height="24" fill="#000" style={{ marginLeft: 3 }}><path d="M7.05 3.606l13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"/></svg>
            }
          </button>
          <button onClick={() => setFollowing(p => !p)} style={{ background: "none", border: `1px solid ${following ? "var(--sp-white)" : "#727272"}`, color: "#fff", borderRadius: 500, padding: "6px 16px", cursor: "pointer", fontSize: 14, fontWeight: 700, fontFamily: "inherit" }}>
            {following ? "Following" : "Follow"}
          </button>
        </div>

        <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>Popular</h2>
        {loading ? (
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} style={{ display: "flex", gap: 12, alignItems: "center", padding: "8px 0" }}>
              <div className="skeleton" style={{ width: 40, height: 40 }} />
              <div style={{ flex: 1 }}>
                <div className="skeleton" style={{ height: 14, width: "60%", marginBottom: 6 }} />
                <div className="skeleton" style={{ height: 12, width: "40%" }} />
              </div>
            </div>
          ))
        ) : (
          <>
            <div className="song-table" style={{ marginBottom: 8 }}>
              {displayedSongs.map((song, i) => (
                <SongRow key={song._id} song={song} index={i} songList={songs} showAlbum={false} />
              ))}
            </div>
            {songs.length > 5 && (
              <button onClick={() => setShowAll(p => !p)} style={{ background: "none", border: "none", color: "var(--sp-gray)", cursor: "pointer", fontSize: 14, fontWeight: 700, padding: "8px 16px", fontFamily: "inherit" }}>
                {showAll ? "Show less" : `See all ${songs.length} songs`}
              </button>
            )}
          </>
        )}

        {!loading && songs.length > 0 && (
          <div style={{ marginTop: 40 }}>
            <div className="section-header">
              <span className="section-title">Discography</span>
            </div>
            <div className="cards-grid">
              {songs.slice(0, 6).map(song => (
                <MusicCard key={song._id} song={song} songList={songs} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
