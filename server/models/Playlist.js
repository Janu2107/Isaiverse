const mongoose = require("mongoose")

const playlistSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: String,
  cover: String,
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  songs: [{
    song: { type: mongoose.Schema.Types.ObjectId, ref: "Song" },
    addedAt: { type: Date, default: Date.now }
  }],
  isPublic: {
    type: Boolean,
    default: true
  },
  followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
}, {
  timestamps: true
})

module.exports = mongoose.model("Playlist", playlistSchema)
