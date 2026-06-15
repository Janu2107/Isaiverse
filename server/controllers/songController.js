const Song = require("../models/Song")

exports.getSongs = async (req, res) => {
  try {
    const { genre, artist, search, limit = 50, page = 1 } = req.query
    const filter = {}

    if (genre) filter.genre = new RegExp(genre, "i")
    if (artist) filter.artist = new RegExp(artist, "i")
    if (search) {
      filter.$or = [
        { title: new RegExp(search, "i") },
        { artist: new RegExp(search, "i") },
        { album: new RegExp(search, "i") }
      ]
    }

    const songs = await Song.find(filter)
      .limit(Number(limit))
      .skip((Number(page) - 1) * Number(limit))
      .sort({ createdAt: -1 })

    res.json(songs)
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message })
  }
}

exports.getSongById = async (req, res) => {
  try {
    const song = await Song.findById(req.params.id)
    if (!song) return res.status(404).json({ message: "Song not found" })
    res.json(song)
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
}

exports.createSong = async (req, res) => {
  try {
    const { title, artist, album, cover, audio, duration, year, genre } = req.body
    if (!title || !artist) return res.status(400).json({ message: "Title and artist are required" })

    const song = await Song.create({
      title, artist, album, cover, audio, duration, year, genre,
      addedBy: req.user?.id
    })
    res.status(201).json(song)
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message })
  }
}

exports.updateSong = async (req, res) => {
  try {
    const song = await Song.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!song) return res.status(404).json({ message: "Song not found" })
    res.json(song)
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
}

exports.deleteSong = async (req, res) => {
  try {
    const song = await Song.findByIdAndDelete(req.params.id)
    if (!song) return res.status(404).json({ message: "Song not found" })
    res.json({ message: "Song deleted" })
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
}

exports.incrementPlays = async (req, res) => {
  try {
    const song = await Song.findByIdAndUpdate(
      req.params.id,
      { $inc: { plays: 1 } },
      { new: true }
    )
    res.json({ plays: song?.plays })
  } catch {
    res.status(500).json({ message: "Server error" })
  }
}
