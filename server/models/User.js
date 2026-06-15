const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    select: false
  },
  dob: String,
  gender: String,
  avatar: String,
  likedSongs: [{ type: mongoose.Schema.Types.ObjectId, ref: "Song" }],
  playlists: [{ type: mongoose.Schema.Types.ObjectId, ref: "Playlist" }]
}, {
  timestamps: true
})

module.exports = mongoose.model("User", userSchema)
