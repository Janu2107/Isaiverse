import { useContext } from "react"
import { PlayerContext } from "../context/PlayerContext"

const PlayIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M7.05 3.606l13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"/>
  </svg>
)

export default function MusicCard({ song, songList = [], type = "album" }) {
  const { playSong, currentSong, isPlaying } = useContext(PlayerContext)
  const isThisPlaying = currentSong?._id === song._id && isPlaying

  const handlePlay = (e) => {
    e.stopPropagation()
    playSong(song, songList.length > 0 ? songList : [song])
  }

  const gradients = [
    "linear-gradient(135deg, #1e3a5f, #0d1f3c)",
    "linear-gradient(135deg, #3d1a47, #1a0a2e)",
    "linear-gradient(135deg, #1a4a1a, #0a2e0a)",
    "linear-gradient(135deg, #4a2a00, #2e1a00)",
    "linear-gradient(135deg, #1a1a4a, #0a0a2e)",
    "linear-gradient(135deg, #4a1a1a, #2e0a0a)",
  ]
  const colorIdx = song._id ? song._id.charCodeAt(song._id.length - 1) % gradients.length : 0

  return (
    <div className="music-card">
      <div className="music-card-img-wrap">
        {song.cover ? (
          <img
            src={song.cover}
            alt={song.title}
            className={`music-card-img ${type === "artist" ? "round" : ""}`}
            onError={e => { e.target.style.display = "none" }}
          />
        ) : (
          <div
            className={`music-card-img ${type === "artist" ? "round" : ""}`}
            style={{
              background: gradients[colorIdx],
              display: "flex", alignItems: "center", justifyContent: "center"
            }}
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="rgba(255,255,255,0.3)">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
            </svg>
          </div>
        )}
        <button className="music-card-play" onClick={handlePlay}>
          {isThisPlaying
            ? <svg viewBox="0 0 24 24" width="20" height="20" fill="#000">
                <path d="M5.7 3a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7H5.7zm10 0a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7h-2.6z"/>
              </svg>
            : <PlayIcon />
          }
        </button>
      </div>
      <div className="music-card-title">{song.title || song.name}</div>
      <div className="music-card-sub">{song.artist || song.description || ""}</div>
    </div>
  )
}
