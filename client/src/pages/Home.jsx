import { useEffect, useState, useContext } from "react"
import { useNavigate } from "react-router-dom"
import MusicCard from "../components/MusicCard"
import { searchSongs, getSongsByLanguage } from "../services/saavn"

const FEATURED = [
  { _id: "f1", title: "Liked Songs",       color: "linear-gradient(135deg,#450af5,#8e8ee5)", heart: true },
  { _id: "f2", title: "Top Tamil Hits",    color: "linear-gradient(135deg,#148a08,#1DB954)" },
  { _id: "f3", title: "Chill Vibes",       color: "linear-gradient(135deg,#0D73EC,#054a8c)" },
  { _id: "f4", title: "Morning Energy",    color: "linear-gradient(135deg,#E96204,#c85000)" },
  { _id: "f5", title: "Late Night Study",  color: "linear-gradient(135deg,#1E3264,#0d1f3c)" },
  { _id: "f6", title: "Workout Mix",       color: "linear-gradient(135deg,#E91429,#8a0010)" },
]

const GENRES = [
  { name: "Pop",               color: "#E13300", query: "english pop hits" },
  { name: "Hip-Hop",          color: "#BA5D07", query: "hip hop hits" },
  { name: "Dance/Electronic", color: "#0D73EC", query: "electronic dance music" },
  { name: "Indie",             color: "#1E3264", query: "indie music" },
  { name: "R&B",               color: "#8D67AB", query: "rnb hits" },
  { name: "Rock",              color: "#E91429", query: "rock music hits" },
  { name: "Tamil Hits",        color: "#148A08", query: "tamil hits" },
  { name: "Bollywood",         color: "#c7003b", query: "bollywood hits 2024" },
]

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return "Good morning"
  if (h < 18) return "Good afternoon"
  return "Good evening"
}

function SkeletonCard() {
  return (
    <div style={{ borderRadius: 8, overflow: "hidden" }}>
      <div className="skeleton" style={{ width: "100%", aspectRatio: "1", borderRadius: 4, marginBottom: 12 }} />
      <div className="skeleton" style={{ height: 14, width: "80%", borderRadius: 2, marginBottom: 6 }} />
      <div className="skeleton" style={{ height: 12, width: "60%", borderRadius: 2 }} />
    </div>
  )
}

function Section({ title, songs, loading, onShowAll }) {
  return (
    <div className="page-section">
      <div className="section-header">
        <span className="section-title">{title}</span>
        {onShowAll && <a className="section-link" onClick={onShowAll}>Show all</a>}
      </div>
      <div className="cards-grid">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          : songs.slice(0, 6).map(song => (
              <MusicCard key={song._id} song={song} songList={songs} />
            ))
        }
      </div>
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const [sections, setSections] = useState({ trending: [], tamil: [], hindi: [], newReleases: [] })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      searchSongs("trending hits 2024", 10),
      getSongsByLanguage("tamil", 10),
      getSongsByLanguage("hindi", 10),
      searchSongs("new releases 2024", 10),
    ]).then(([trending, tamil, hindi, newReleases]) => {
      setSections({ trending, tamil, hindi, newReleases })
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <div className="fade-in" style={{ paddingBottom: 40 }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 16, marginTop: 8 }}>{getGreeting()}</h2>
        <div className="quick-grid">
          {FEATURED.map((item) => (
            <div key={item._id} className="quick-card" onClick={() => navigate(`/playlist/${item._id}`)}>
              <div style={{ width: 56, height: 56, flexShrink: 0, background: item.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {item.heart
                  ? <svg width="24" height="24" viewBox="0 0 24 24" fill="rgba(255,255,255,0.8)"><path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/></svg>
                  : <svg width="24" height="24" viewBox="0 0 24 24" fill="rgba(255,255,255,0.6)"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
                }
              </div>
              <span className="quick-card-title">{item.title}</span>
            </div>
          ))}
        </div>
      </div>

      <Section title="Trending now"         songs={sections.trending}    loading={loading} onShowAll={() => navigate("/search")} />
      <Section title="Tamil hits"           songs={sections.tamil}       loading={loading} onShowAll={() => navigate("/search?q=tamil+hits")} />
      <Section title="Bollywood favourites" songs={sections.hindi}       loading={loading} onShowAll={() => navigate("/search?q=bollywood")} />
      <Section title="New releases"         songs={sections.newReleases} loading={loading} />

      <div className="page-section">
        <div className="section-header"><span className="section-title">Browse by genre</span></div>
        <div className="browse-grid">
          {GENRES.map(genre => (
            <div key={genre.name} className="browse-card" style={{ background: genre.color }}
              onClick={() => navigate(`/search?q=${encodeURIComponent(genre.query)}`)}>
              <span className="browse-card-title">{genre.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
