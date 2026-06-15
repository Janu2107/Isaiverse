import { saavnApi } from "./api"

// Search songs — returns array of tracks ready for your player
export async function searchSongs(query, limit = 20) {
  const res = await saavnApi.get("/search/songs", { params: { query, limit } })
  return formatSongs(res.data?.data?.results || [])
}

// Get songs by language (tamil, hindi, english, etc.)
export async function getSongsByLanguage(language = "tamil", limit = 50) {
  const res = await saavnApi.get("/search/songs", { params: { query: `${language} hits 2024`, limit } })
  return formatSongs(res.data?.data?.results || [])
}

// Get a full album with all its songs
export async function getAlbum(albumId) {
  const res = await saavnApi.get("/albums", { params: { id: albumId } })
  const album = res.data?.data
  const songs = formatSongs(album?.songs || [])
  return {
    id: album?.id,
    name: album?.name,
    artist: album?.artists?.primary?.[0]?.name || songs[0]?.artist || "Unknown",
    cover: album?.image?.find(i => i.quality === "500x500")?.url || album?.image?.[album.image.length-1]?.url,
    year: album?.year,
    songs,
  }
}

// Search albums
export async function searchAlbums(query, limit = 10) {
  const res = await saavnApi.get("/search/albums", { params: { query, limit } })
  return res.data?.data?.results?.map(a => ({
    id: a.id,
    name: a.name,
    artist: a.artists?.primary?.[0]?.name || "",
    cover: a.image?.find(i => i.quality === "500x500")?.url || a.image?.[a.image?.length-1]?.url || "",
    year: a.year,
    url: a.url
  })) || []
}

// Search artists
export async function searchArtists(query, limit = 10) {
  const res = await saavnApi.get("/search/artists", { params: { query, limit } })
  return res.data?.data?.results || []
}

// Get full artist with top songs
export async function getArtist(artistId) {
  const res = await saavnApi.get("/artists", { params: { id: artistId } })
  const artist = res.data?.data
  const cover = artist?.image?.find(i => i.quality === "500x500")?.url || artist?.image?.[artist.image?.length-1]?.url
  return {
    id: artist?.id,
    name: artist?.name,
    cover,
    bio: artist?.bio?.[0]?.text || "",
    followerCount: artist?.followerCount,
    topSongs: formatSongs(artist?.topSongs || []),
  }
}

// Convert Saavn format → your app's song format
function formatSongs(songs) {
  return songs
    .filter(s => s.downloadUrl?.length > 0)
    .map(s => ({
      _id: s.id,
      title: s.name,
      artist: s.artists?.primary?.map(a => a.name).join(", ") || "Unknown",
      album: s.album?.name || "",
      cover: s.image?.find(i => i.quality === "500x500")?.url || s.image?.[s.image?.length-1]?.url || "",
      // Pick best quality — 320kbps preferred
      audio: s.downloadUrl?.find(d => d.quality === "320kbps")?.url
          || s.downloadUrl?.find(d => d.quality === "160kbps")?.url
          || s.downloadUrl?.[s.downloadUrl.length-1]?.url || "",
      duration: s.duration || 0,
      year: s.year,
      language: s.language,
      plays: s.playCount || 0,
    }))
    .filter(s => s.audio)
}
