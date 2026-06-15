const router = require("express").Router()
const {
  getSongs, getSongById, createSong,
  updateSong, deleteSong, incrementPlays
} = require("../controllers/songController")
const protect = require("../middleware/authMiddleware")

router.get("/", getSongs)
router.get("/:id", getSongById)
router.post("/", protect, createSong)
router.put("/:id", protect, updateSong)
router.delete("/:id", protect, deleteSong)
router.post("/:id/play", incrementPlays)

module.exports = router
