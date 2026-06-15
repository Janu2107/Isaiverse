import { useState, useEffect, useRef } from "react"
import { useSearchParams, useNavigate } from "react-router-dom"
import MusicCard from "../components/MusicCard"
import SongRow from "../components/SongRow"
import { searchSongs, searchAlbums, searchArtists } from "../services/saavn"

const GENRES = [
  { name: "Podcasts",        color: "#006450", emoji: "🎙" },
  { name: "Live Events",     color: "#8400E7", emoji: "🎤" },
  { name: "Made For You",    color: "#1E3264", emoji: "🎯" },
  { name: "New Releases",    color: "#E13300", emoji: "✨" },
  { name: "Pop",             color: "#E13300", emoji: "🎵" },
  { name: "Hip-Hop",        color: "#BA5D07", emoji: "🎤" },
  { name: "Dance/Electronic",color: "#0D73EC", emoji: "🎧" },
  { name: "Indie",           color: "#1E3264", emoji: "🎸" },
  { name: "R&B",             color: "#8D67AB", emoji: "💜" },
  { name: "Rock",            color: "#E91429", emoji: "🤘" },
  { name: "Tamil Hits",      color: "#148A08", emoji: "🎵" },
  { name: "Carnatic",        color: "#7D4F00", emoji: "🪗" },
  { name: "Devotional",      color: "#D84000", emoji: "🙏" },
  { name: "Romance",         color: "#C62FC3", emoji: "❤️" },
  { name: "Workout",         color: "#1E3264", emoji: "💪" },
  { name: "Focus",           color: "#006450", emoji: "🧠" },
]

const TABS = ["Songs", "Artists", "Albums"]

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const [query, setQuery] = useState(searchParams.get("q") || "")
  const [activeTab, setActiveTab] = useState("Songs")
  const [songs, setSongs] = useState([])
  const [albums, setAlbums] = useState([])
  const [artists, setArtists] = useState([])
  const [loading, setLoading] = useState(false)
  const debounceRef = useRef(null)

  // Run search when query changes (with debounce) or on mount if q param exists
  useEffect(() => {
    const q = searchParams.get("q") || ""
    if (q && q !== query) setQuery(q)
  }, [searchParams])

  useEffect(() => {
    if (!query.trim()) { setSongs([]); setAlbums([]); setArtists([]); return }
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      setLoading(true)
      setSearchParams({ q: query })
      Promise.all([
        searchSongs(query, 30),
        searchAlbums(query, 10),
        searchArtists(query, 10),
      ]).then(([s, al, ar]) => {
        setSongs(s); setAlbums(al); setArtists(ar)
      }).catch(() => {}).finally(() => setLoading(false))
    }, 400)
    return () => clearTimeout(debounceRef.current)
  }, [query])

  return (
    <div className="fade-in" style={{ paddingBottom: 40 }}>
      {/* Sticky search box */}
      <div style={{ padding: "8px 0 16px", position: "sticky", top: 0, zIndex: 10, background: "var(--sp-dark)" }}>
        <div style={{ maxWidth: 480, position: "relative" }}>
          <svg style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", width: 20, height: 20, fill: "#000" }} viewBox="0 0 24 24">
            <path d="M10.533 1.279c-5.18 0-9.407 4.927-8.917 10.237.44 4.795 4.656 8.5 9.492 8.5.888 0 1.76-.118 2.598-.343l3.484 3.484a1 1 0 0 0 .707.293H21a1 1 0 0 0 1-1v-3.808a1 1 0 0 0-.293-.707l-3.315-3.316A9.137 9.137 0 0 0 18.287 12C18.287 6.74 14.3 1.279 10.533 1.279zM3.616 10.443c-.38-4.141 2.921-7.164 6.917-7.164 3.088 0 6.254 4.072 6.254 8.721 0 1.124-.222 2.201-.664 3.192a1 1 0 0 0 .208 1.07l3.469 3.469V21H18l-3.351-3.351a1 1 0 0 0-1.12-.2 7.144 7.144 0 0 1-2.529.463c-3.893 0-7.224-2.937-7.584-6.469z"/>
          </svg>
          <input
            className="search-input"
            placeholder="What do you want to play?"
            value={query}
            onChange={e => setQuery(e.target.value)}
            style={{ width: "100%", fontSize: 16, padding: "14px 14px 14px 44px" }}
            autoFocus
          />
          {query && (
            <button onClick={() => { setQuery(""); setSearchParams({}) }}
              style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#000", display: "flex", padding: 4 }}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M3.293 3.293a1 1 0 0 1 1.414 0L12 10.586l7.293-7.293a1 1 0 1 1 1.414 1.414L13.414 12l7.293 7.293a1 1 0 0 1-1.414 1.414L12 13.414l-7.293 7.293a1 1 0 0 1-1.414-1.414L10.586 12 3.293 4.707a1 1 0 0 1 0-1.414z"/></svg>
            </button>
          )}
        </div>
      </div>

      {query ? (
        <div>
          {/* Tabs */}
          <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
            {TABS.map(tab => (
              <button key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  background: activeTab === tab ? "#fff" : "transparent",
                  color: activeTab === tab ? "#000" : "#fff",
                  border: activeTab === tab ? "none" : "1px solid #727272",
                  borderRadius: 500, padding: "6px 16px", cursor: "pointer",
                  fontSize: 14, fontWeight: 700, fontFamily: "inherit",
                  transition: "all 0.1s"
                }}>
                {tab}
              </button>
            ))}
          </div>

          {loading && (
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} style={{ width: 180 }}>
                  <div className="skeleton" style={{ width: "100%", aspectRatio: "1", borderRadius: 4, marginBottom: 8 }} />
                  <div className="skeleton" style={{ height: 14, width: "80%", marginBottom: 4 }} />
                  <div className="skeleton" style={{ height: 12, width: "60%" }} />
                </div>
              ))}
            </div>
          )}

          {!loading && activeTab === "Songs" && (
            songs.length === 0
              ? <div className="empty-state"><h3>No songs found for "{query}"</h3><p>Try different keywords.</p></div>
              : <div className="song-table">
                  <div className="song-table-header">
                    <span>#</span><span>Title</span><span>Album</span><span>Date added</span><span style={{ textAlign: "right" }}>⏱</span>
                  </div>
                  {songs.map((song, i) => <SongRow key={song._id} song={song} index={i} songList={songs} />)}
                </div>
          )}

          {!loading && activeTab === "Albums" && (
            albums.length === 0
              ? <div className="empty-state"><h3>No albums found</h3></div>
              : <div className="cards-grid">
                  {albums.map(album => (
                    <div key={album.id} className="music-card" onClick={() => navigate(`/album/${album.id}`)}>
                      <div className="music-card-img-wrap">
                        {album.cover
                          ? <img src={album.cover} alt={album.name} className="music-card-img" />
                          : <div className="music-card-img" style={{ background: "#282828", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <svg width="40" height="40" viewBox="0 0 24 24" fill="rgba(255,255,255,0.3)"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
                            </div>
                        }
                        <button className="music-card-play" onClick={e => { e.stopPropagation(); navigate(`/album/${album.id}`) }}>
                          <svg viewBox="0 0 24 24" width="20" height="20" fill="#000"><path d="M7.05 3.606l13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"/></svg>
                        </button>
                      </div>
                      <div className="music-card-title">{album.name}</div>
                      <div className="music-card-sub">{album.year} • {album.artist}</div>
                    </div>
                  ))}
                </div>
          )}

          {!loading && activeTab === "Artists" && (
            artists.length === 0
              ? <div className="empty-state"><h3>No artists found</h3></div>
              : <div className="cards-grid">
                  {artists.map(artist => {
                    const img = artist.image?.find(i => i.quality === "500x500")?.url || artist.image?.[artist.image.length - 1]?.url
                    return (
                      <div key={artist.id} className="music-card" onClick={() => navigate(`/artist/${artist.id}`)}>
                        <div className="music-card-img-wrap">
                          {img
                            ? <img src={img} alt={artist.name} className="music-card-img round" />
                            : <div className="music-card-img round" style={{ background: "#282828", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 700 }}>
                                {artist.name?.[0]?.toUpperCase()}
                              </div>
                          }
                          <button className="music-card-play" onClick={e => { e.stopPropagation(); navigate(`/artist/${artist.id}`) }}>
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="#000"><path d="M7.05 3.606l13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"/></svg>
                          </button>
                        </div>
                        <div className="music-card-title">{artist.name}</div>
                        <div className="music-card-sub">Artist</div>
                      </div>
                    )
                  })}
                </div>
          )}
        </div>
      ) : (
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>Browse all</h2>
          <div className="browse-grid">
            {GENRES.map(g => (
              <div key={g.name} className="browse-card" style={{ background: g.color }}
                onClick={() => setQuery(g.name)}>
                <span className="browse-card-title">{g.name}</span>
                <span style={{ position: "absolute", bottom: 12, right: 12, fontSize: 48 }}>{g.emoji}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
