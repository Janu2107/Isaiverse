import { createContext, useState, useRef, useEffect, useCallback } from "react"

export const PlayerContext = createContext()

export const PlayerProvider = ({ children }) => {
  const [currentSong, setCurrentSong] = useState(null)
  const [queue, setQueue] = useState([])
  const [queueIndex, setQueueIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [isMuted, setIsMuted] = useState(false)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState("none") // none | one | all
  const [liked, setLiked] = useState(new Set())

  const audioRef = useRef(new Audio())

  useEffect(() => {
    const audio = audioRef.current

    const onTimeUpdate = () => setProgress(audio.currentTime)
    const onDurationChange = () => setDuration(audio.duration || 0)
    const onEnded = () => {
      if (repeat === "one") {
        audio.currentTime = 0
        audio.play()
      } else {
        nextSong()
      }
    }
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)

    audio.addEventListener("timeupdate", onTimeUpdate)
    audio.addEventListener("durationchange", onDurationChange)
    audio.addEventListener("ended", onEnded)
    audio.addEventListener("play", onPlay)
    audio.addEventListener("pause", onPause)

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate)
      audio.removeEventListener("durationchange", onDurationChange)
      audio.removeEventListener("ended", onEnded)
      audio.removeEventListener("play", onPlay)
      audio.removeEventListener("pause", onPause)
    }
  }, [repeat, queueIndex, queue, shuffle])

  useEffect(() => {
    audioRef.current.volume = isMuted ? 0 : volume
  }, [volume, isMuted])

  const playSong = useCallback((song, songList = []) => {
    const audio = audioRef.current
    setCurrentSong(song)
    audio.src = song.audio || ""
    audio.load()
    audio.play().catch(() => {})
    setIsPlaying(true)

    if (songList.length > 0) {
      setQueue(songList)
      setQueueIndex(songList.findIndex(s => s._id === song._id))
    }
  }, [])

  const togglePlay = useCallback(() => {
    const audio = audioRef.current
    if (isPlaying) audio.pause()
    else audio.play().catch(() => {})
  }, [isPlaying])

  const nextSong = useCallback(() => {
    if (queue.length === 0) return
    let idx
    if (shuffle) {
      idx = Math.floor(Math.random() * queue.length)
    } else {
      idx = (queueIndex + 1) % queue.length
    }
    if (repeat === "none" && idx === 0 && !shuffle) return
    setQueueIndex(idx)
    playSong(queue[idx], queue)
  }, [queue, queueIndex, shuffle, repeat, playSong])

  const prevSong = useCallback(() => {
    const audio = audioRef.current
    if (audio.currentTime > 3) {
      audio.currentTime = 0
      return
    }
    if (queue.length === 0) return
    const idx = (queueIndex - 1 + queue.length) % queue.length
    setQueueIndex(idx)
    playSong(queue[idx], queue)
  }, [queue, queueIndex, playSong])

  const seek = useCallback((time) => {
    audioRef.current.currentTime = time
    setProgress(time)
  }, [])

  const toggleLike = useCallback((songId) => {
    setLiked(prev => {
      const next = new Set(prev)
      if (next.has(songId)) next.delete(songId)
      else next.add(songId)
      return next
    })
  }, [])

  const toggleShuffle = () => setShuffle(p => !p)
  const cycleRepeat = () => setRepeat(p => p === "none" ? "all" : p === "all" ? "one" : "none")
  const toggleMute = () => setIsMuted(p => !p)

  return (
    <PlayerContext.Provider value={{
      currentSong, isPlaying, progress, duration,
      volume, setVolume, isMuted, toggleMute,
      shuffle, toggleShuffle, repeat, cycleRepeat,
      liked, toggleLike,
      playSong, togglePlay, nextSong, prevSong, seek,
      queue
    }}>
      {children}
    </PlayerContext.Provider>
  )
}
