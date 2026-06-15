const Playlist = require("../models/Playlist")
const User = require("../models/User")

exports.getMyPlaylists = async (req, res) => {
  try {
    const playlists = await Playlist.find({ owner: req.user.id })
      .populate("songs.song")
      .sort({ updatedAt: -1 })
    res.json(playlists)
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
}

exports.getPlaylistById = async (req, res) => {
  try {
    const playlist = await Playlist.findById(req.params.id)
      .populate("songs.song")
      .populate("owner", "name")

    if (!playlist) return res.status(404).json({ message: "Playlist not found" })
    if (!playlist.isPublic && playlist.owner._id.toString() !== req.user?.id)
      return res.status(403).json({ message: "Forbidden" })

    res.json(playlist)
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
}

exports.createPlaylist = async (req, res) => {
  try {
    const { name, description, isPublic } = req.body
    if (!name) return res.status(400).json({ message: "Playlist name is required" })

    const playlist = await Playlist.create({
      name,
      description,
      isPublic: isPublic !== false,
      owner: req.user.id
    })

    await User.findByIdAndUpdate(req.user.id, { $push: { playlists: playlist._id } })
    res.status(201).json(playlist)
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message })
  }
}

exports.updatePlaylist = async (req, res) => {
  try {
    const playlist = await Playlist.findOne({ _id: req.params.id, owner: req.user.id })
    if (!playlist) return res.status(404).json({ message: "Playlist not found" })

    Object.assign(playlist, req.body)
    await playlist.save()
    res.json(playlist)
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
}

exports.deletePlaylist = async (req, res) => {
  try {
    const playlist = await Playlist.findOneAndDelete({ _id: req.params.id, owner: req.user.id })
    if (!playlist) return res.status(404).json({ message: "Playlist not found" })

    await User.findByIdAndUpdate(req.user.id, { $pull: { playlists: playlist._id } })
    res.json({ message: "Playlist deleted" })
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
}

exports.addSongToPlaylist = async (req, res) => {
  try {
    const { songId } = req.body
    const playlist = await Playlist.findOne({ _id: req.params.id, owner: req.user.id })
    if (!playlist) return res.status(404).json({ message: "Playlist not found" })

    const alreadyIn = playlist.songs.some(s => s.song.toString() === songId)
    if (alreadyIn) return res.status(400).json({ message: "Song already in playlist" })

    playlist.songs.push({ song: songId })
    await playlist.save()
    res.json(playlist)
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
}

exports.removeSongFromPlaylist = async (req, res) => {
  try {
    const playlist = await Playlist.findOne({ _id: req.params.id, owner: req.user.id })
    if (!playlist) return res.status(404).json({ message: "Playlist not found" })

    playlist.songs = playlist.songs.filter(s => s.song.toString() !== req.params.songId)
    await playlist.save()
    res.json(playlist)
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
}
