import { useContext, useRef, useCallback } from "react"
import { PlayerContext } from "../context/PlayerContext"

const formatTime = (s) => {
  if (!s || isNaN(s)) return "0:00"
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60).toString().padStart(2, "0")
  return `${m}:${sec}`
}

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" className="play-icon">
    <path d="M7.05 3.606l13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"/>
  </svg>
)
const PauseIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M5.7 3a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7H5.7zm10 0a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7h-2.6z"/>
  </svg>
)
const SkipPrevIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M3.3 1a.7.7 0 0 1 .7.7v8.15l9.261-4.497a1 1 0 0 1 1.439.866v3.29l9.262-4.497a1 1 0 0 1 1.438.866v12.233a1 1 0 0 1-1.438.866L14.7 14.48v3.29a1 1 0 0 1-1.44.866L4 14.14V22.3a.7.7 0 0 1-1.4 0V1.7a.7.7 0 0 1 .7-.7z"/>
  </svg>
)
const SkipNextIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M20.7 1a.7.7 0 0 1 .7.7v8.15l-9.261-4.497a1 1 0 0 0-1.439.866v3.29L1.438 4.012A1 1 0 0 0 0 4.878v12.233a1 1 0 0 0 1.438.866L10.7 13.48v3.29a1 1 0 0 0 1.44.866L21 13.14V22.3a.7.7 0 0 0 1.4 0V1.7a.7.7 0 0 0-.7-.7z"/>
  </svg>
)
const ShuffleIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M17.676 3.576a.5.5 0 0 0-.353.854l1.646 1.646H13.5a.5.5 0 0 0-.38.173l-2.875 3.448a.5.5 0 0 0 .76.646L13.73 7h5.239l-1.646 1.646a.5.5 0 0 0 .707.707l2.5-2.5a.5.5 0 0 0 0-.707l-2.5-2.5a.5.5 0 0 0-.354-.146zM3 7.5a.5.5 0 0 1 .5-.5h3.323a.5.5 0 0 1 .38.173l1 1.2a.5.5 0 1 1-.76.646l-.828-.993H3.5a.5.5 0 0 1-.5-.526zm13.93 5.754L14.2 16.27h-4.43a.5.5 0 0 0-.38.173l-2.5 3a.5.5 0 0 0 .76.646L9.77 17.27H14a.5.5 0 0 0 .38-.173l3-3.596a.5.5 0 0 0-.45-.247zm2.393 1.67a.5.5 0 0 0-.353.853l1.646 1.647h-.616a.5.5 0 0 0 0 1h1.5a.5.5 0 0 0 .5-.5v-1.5a.5.5 0 0 0-1 0v.086l-1.323-1.323a.5.5 0 0 0-.354-.147z"/>
  </svg>
)
const RepeatIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M0 13.976a1 1 0 0 1 1-1h2.5a1 1 0 1 1 0 2H2.125A9.5 9.5 0 0 0 19.5 12a1 1 0 1 1 2 0 11.5 11.5 0 0 1-19.5 8.248V21.5a1 1 0 1 1-2 0v-7.524zm4.5-2a1 1 0 1 1-2 0 11.5 11.5 0 0 1 19.5-8.248V2.5a1 1 0 1 1 2 0v7.476a1 1 0 0 1-1 1H20.5a1 1 0 1 1 0-2h1.375A9.5 9.5 0 0 0 4.5 11.976z"/>
  </svg>
)
const VolumeIcon = ({ muted }) => (
  <svg viewBox="0 0 24 24">
    {muted
      ? <path d="M13 3.08V1a1 1 0 0 0-1.707-.707l-5.586 5.586H3a1 1 0 0 0-1 1V14a1 1 0 0 0 1 1h2.707l5.586 5.586A1 1 0 0 0 13 20v-2.08a9.028 9.028 0 0 1 0-14.84zm-2 13.692L6.707 12.48A1 1 0 0 0 6 12H4V9h2a1 1 0 0 0 .707-.293L11 4.228v12.544zm9.707-5.979a1 1 0 0 0-1.414-1.414L18 10.793l-1.293-1.414a1 1 0 0 0-1.414 1.414L16.586 12l-1.293 1.293a1 1 0 1 0 1.414 1.414L18 13.207l1.293 1.293a1 1 0 0 0 1.414-1.414L19.414 12l1.293-1.207z"/>
      : <path d="M13 3.08V1a1 1 0 0 0-1.707-.707l-5.586 5.586H3a1 1 0 0 0-1 1V14a1 1 0 0 0 1 1h2.707l5.586 5.586A1 1 0 0 0 13 20v-2.08a9.028 9.028 0 0 1 0-14.84zm-2 13.692L6.707 12.48A1 1 0 0 0 6 12H4V9h2a1 1 0 0 0 .707-.293L11 4.228v12.544zm5.063-11.634a1 1 0 0 1 1.414 0A8.978 8.978 0 0 1 20 12c0 2.446-.979 4.67-2.56 6.294a1 1 0 0 1-1.438-1.39A6.978 6.978 0 0 0 18 12a6.978 6.978 0 0 0-1.937-4.862 1 1 0 0 1 0-1.4z"/>
    }
  </svg>
)
const HeartIcon = ({ filled }) => (
  <svg viewBox="0 0 24 24">
    {filled
      ? <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/>
      : <path d="M1.724 1.724a4.793 4.793 0 0 1 6.773 0l3.503 3.503 3.503-3.503a4.793 4.793 0 1 1 6.773 6.773L12 18.773l-10.276-10.276a4.793 4.793 0 0 1 0-6.773z"/>
    }
  </svg>
)
const QueueIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M15 3a1 1 0 0 1 1-1h7a1 1 0 1 1 0 2h-7a1 1 0 0 1-1-1zm-1 5a1 1 0 0 1 1-1h8a1 1 0 1 1 0 2h-8a1 1 0 0 1-1-1zm3 5a1 1 0 0 1 1-1h5a1 1 0 1 1 0 2h-5a1 1 0 0 1-1-1zm-4.554-4.836a1 1 0 0 0-1.405.17l-5.37 6.71-2.193-2.193a1 1 0 0 0-1.414 1.414l3 3a1 1 0 0 0 1.518-.115l6-7.5a1 1 0 0 0-.136-1.486z"/>
  </svg>
)

export default function Player() {
  const {
    currentSong, isPlaying, progress, duration,
    volume, setVolume, isMuted, toggleMute,
    shuffle, toggleShuffle, repeat, cycleRepeat,
    liked, toggleLike,
    togglePlay, nextSong, prevSong, seek
  } = useContext(PlayerContext)

  const progressRef = useRef(null)
  const volumeRef = useRef(null)

  const handleProgressClick = useCallback((e) => {
    const rect = progressRef.current.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    seek(ratio * duration)
  }, [duration, seek])

  const handleVolumeClick = useCallback((e) => {
    const rect = volumeRef.current.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    setVolume(ratio)
  }, [setVolume])

  const progressPercent = duration > 0 ? (progress / duration) * 100 : 0

  return (
    <div className="player-bar">
      {/* LEFT — Now Playing */}
      <div className="player-left">
        {currentSong ? (
          <>
            <div style={{
              width: 56, height: 56, borderRadius: 4, overflow: "hidden",
              background: "var(--sp-dark-3)", flexShrink: 0
            }}>
              {currentSong.cover ? (
                <img src={currentSong.cover} alt={currentSong.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <div style={{
                  width: "100%", height: "100%",
                  background: "linear-gradient(135deg, #404040, #282828)",
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--sp-gray)">
                    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                  </svg>
                </div>
              )}
            </div>
            <div className="player-info">
              <div className="player-title">{currentSong.title}</div>
              <div className="player-artist">{currentSong.artist}</div>
            </div>
            <button
              className={`player-like-btn ${liked.has(currentSong._id) ? "liked" : ""}`}
              onClick={() => toggleLike(currentSong._id)}
            >
              <HeartIcon filled={liked.has(currentSong._id)} />
            </button>
          </>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 56, height: 56, borderRadius: 4,
              background: "var(--sp-dark-3)"
            }} />
            <div>
              <div style={{ height: 12, width: 100, borderRadius: 2, background: "var(--sp-dark-3)", marginBottom: 6 }} />
              <div style={{ height: 10, width: 70, borderRadius: 2, background: "var(--sp-dark-3)" }} />
            </div>
          </div>
        )}
      </div>

      {/* CENTER — Controls + Progress */}
      <div className="player-center">
        <div className="player-controls">
          <button
            className={`ctrl-btn ${shuffle ? "active" : ""}`}
            onClick={toggleShuffle}
            title="Enable shuffle"
          >
            <ShuffleIcon />
          </button>
          <button className="ctrl-btn" onClick={prevSong} title="Previous">
            <SkipPrevIcon />
          </button>
          <button className="play-btn" onClick={togglePlay} disabled={!currentSong}>
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button className="ctrl-btn" onClick={nextSong} title="Next">
            <SkipNextIcon />
          </button>
          <button
            className={`ctrl-btn ${repeat !== "none" ? "active" : ""}`}
            onClick={cycleRepeat}
            title={`Repeat: ${repeat}`}
            style={{ position: "relative" }}
          >
            <RepeatIcon />
            {repeat === "one" && (
              <span style={{
                position: "absolute", top: -2, right: -2, fontSize: 8,
                background: "var(--sp-green)", color: "#000",
                borderRadius: "50%", width: 10, height: 10,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 700
              }}>1</span>
            )}
          </button>
        </div>

        <div className="progress-row">
          <span className="time-label">{formatTime(progress)}</span>
          <div
            className="progress-bar"
            ref={progressRef}
            onClick={handleProgressClick}
            style={{ "--progress": `${progressPercent}%` }}
          />
          <span className="time-label">{formatTime(duration)}</span>
        </div>
      </div>

      {/* RIGHT — Volume + extras */}
      <div className="player-right">
        <button className="ctrl-btn" title="Queue">
          <QueueIcon />
        </button>
        <div className="volume-row">
          <button className="ctrl-btn" onClick={toggleMute} title={isMuted ? "Unmute" : "Mute"}>
            <VolumeIcon muted={isMuted} />
          </button>
          <div
            className="volume-bar"
            ref={volumeRef}
            onClick={handleVolumeClick}
            style={{ "--volume": `${(isMuted ? 0 : volume) * 100}%` }}
          />
        </div>
      </div>
    </div>
  )
}
