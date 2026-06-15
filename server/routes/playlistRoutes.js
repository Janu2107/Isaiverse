const router = require("express").Router()
const {
  getMyPlaylists, getPlaylistById,
  createPlaylist, updatePlaylist, deletePlaylist,
  addSongToPlaylist, removeSongFromPlaylist
} = require("../controllers/playlistController")
const protect = require("../middleware/authMiddleware")

router.get("/", protect, getMyPlaylists)
router.get("/:id", getPlaylistById)
router.post("/", protect, createPlaylist)
router.put("/:id", protect, updatePlaylist)
router.delete("/:id", protect, deletePlaylist)
router.post("/:id/songs", protect, addSongToPlaylist)
router.delete("/:id/songs/:songId", protect, removeSongFromPlaylist)

module.exports = router
