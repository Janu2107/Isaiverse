import { useContext, useState } from "react"
import { PlayerContext } from "../context/PlayerContext"

const formatDuration = (s) => {
  if (!s) return "—"
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60).toString().padStart(2, "0")
  return `${m}:${sec}`
}

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
    <path d="M7.05 3.606l13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"/>
  </svg>
)
const HeartIcon = ({ filled }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    {filled
      ? <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/>
      : <path d="M1.724 1.724a4.793 4.793 0 0 1 6.773 0l3.503 3.503 3.503-3.503a4.793 4.793 0 1 1 6.773 6.773L12 18.773l-10.276-10.276a4.793 4.793 0 0 1 0-6.773z"/>
    }
  </svg>
)

export default function SongRow({ song, index, songList = [], showAlbum = true, dateAdded = null }) {
  const { playSong, currentSong, isPlaying, liked, toggleLike } = useContext(PlayerContext)
  const [hovered, setHovered] = useState(false)
  const isThisPlaying = currentSong?._id === song._id
  const isLiked = liked.has(song._id)

  const handlePlay = () => {
    playSong(song, songList.length > 0 ? songList : [song])
  }

  return (
    <div
      className={`song-row ${isThisPlaying ? "playing" : ""}`}
      onDoubleClick={handlePlay}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* # */}
      <div className="song-row-num" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        {isThisPlaying && isPlaying ? (
          <div className="equalizer">
            <div className="eq-bar" />
            <div className="eq-bar" />
            <div className="eq-bar" />
          </div>
        ) : hovered ? (
          <button
            onClick={handlePlay}
            style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", display: "flex" }}
          >
            <PlayIcon />
          </button>
        ) : (
          <span style={{ color: isThisPlaying ? "var(--sp-green)" : "var(--sp-gray)" }}>
            {index + 1}
          </span>
        )}
      </div>

      {/* Title + Artist */}
      <div className="song-row-title">
        <div style={{
          width: 40, height: 40, borderRadius: 4, overflow: "hidden",
          background: "var(--sp-dark-3)", flexShrink: 0
        }}>
          {song.cover
            ? <img src={song.cover} alt={song.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            : <div style={{ width: "100%", height: "100%", background: "#282828", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#727272">
                  <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                </svg>
              </div>
          }
        </div>
        <div style={{ minWidth: 0 }}>
          <div className="song-row-name">{song.title}</div>
          <div className="song-row-artist">{song.artist}</div>
        </div>
      </div>

      {/* Album */}
      {showAlbum && (
        <div className="song-row-album">{song.album || "—"}</div>
      )}

      {/* Date */}
      <div className="song-row-date">
        {dateAdded || "—"}
      </div>

      {/* Duration + Like */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 12 }}>
        {hovered && (
          <button
            onClick={(e) => { e.stopPropagation(); toggleLike(song._id) }}
            style={{
              background: "none", border: "none",
              color: isLiked ? "var(--sp-green)" : "var(--sp-gray)",
              cursor: "pointer", display: "flex", padding: 2,
              transition: "color 0.1s"
            }}
          >
            <HeartIcon filled={isLiked} />
          </button>
        )}
        <span className="song-row-duration">{formatDuration(song.duration)}</span>
      </div>
    </div>
  )
}
