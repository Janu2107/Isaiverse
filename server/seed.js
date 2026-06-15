// Run: node seed.js
// Seeds the database with sample songs for testing

const mongoose = require("mongoose")
const dotenv = require("dotenv")
dotenv.config()

const Song = require("./models/Song")

const SAMPLE_SONGS = [
  {
    title: "Vennilave Vennilave",
    artist: "AR Rahman",
    album: "Minsara Kanavu",
    genre: "Tamil",
    duration: 285,
    year: 1997,
    cover: "https://via.placeholder.com/300/1DB954/ffffff?text=AR+Rahman",
    audio: ""
  },
  {
    title: "Kannalanea",
    artist: "AR Rahman",
    album: "Bombay",
    genre: "Tamil",
    duration: 254,
    year: 1995,
    cover: "https://via.placeholder.com/300/450af5/ffffff?text=Bombay",
    audio: ""
  },
  {
    title: "Unna Vida Maatein",
    artist: "Ilaiyaraaja",
    album: "Michael Madana Kamarajan",
    genre: "Tamil",
    duration: 312,
    year: 1990,
    cover: "https://via.placeholder.com/300/e91429/ffffff?text=MMK",
    audio: ""
  },
  {
    title: "Thalli Pogathey",
    artist: "AR Rahman",
    album: "Achcham Yenbadhu Madamaiyada",
    genre: "Tamil",
    duration: 268,
    year: 2016,
    cover: "https://via.placeholder.com/300/0d73ec/ffffff?text=AYM",
    audio: ""
  },
  {
    title: "Nenjukulle",
    artist: "AR Rahman",
    album: "Kadal",
    genre: "Tamil",
    duration: 291,
    year: 2013,
    cover: "https://via.placeholder.com/300/148a08/ffffff?text=Kadal",
    audio: ""
  },
  {
    title: "Enna Solla Pogirai",
    artist: "Harris Jayaraj",
    album: "Kandukondain Kandukondain",
    genre: "Tamil",
    duration: 306,
    year: 2000,
    cover: "https://via.placeholder.com/300/8400e7/ffffff?text=HJ",
    audio: ""
  },
]

async function seed() {
  await mongoose.connect(process.env.MONGO_URI)
  console.log("Connected to MongoDB")

  await Song.deleteMany({})
  console.log("Cleared existing songs")

  const inserted = await Song.insertMany(SAMPLE_SONGS)
  console.log(`✅ Inserted ${inserted.length} songs`)

  await mongoose.disconnect()
  console.log("Done! 🎵")
}

seed().catch(err => { console.error(err); process.exit(1) })
