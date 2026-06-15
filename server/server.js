const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const connectDB = require("./config/db")

dotenv.config()

const app = express()

connectDB()

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true
}))
app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: true }))

// Routes
app.use("/api/auth", require("./routes/authRoutes"))
app.use("/api/songs", require("./routes/songRoutes"))
app.use("/api/playlists", require("./routes/playlistRoutes"))

app.get("/", (req, res) => res.json({ message: "Isaiverse API is running 🎵" }))

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ message: "Internal server error" })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`🎵 Isaiverse server running on port ${PORT}`))
