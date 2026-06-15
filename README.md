# 🎵 Isaiverse — Spotify Clone

A full-stack Spotify clone built with React + Node.js + MongoDB. Pixel-perfect Spotify UI/UX with full audio playback engine.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Clone & Install

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure Environment

Edit `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/isaiverse
JWT_SECRET=your_super_secret_key_here
CLIENT_URL=http://localhost:5173
```

### 3. Seed Sample Data (optional)

```bash
cd server
npm run seed
```

### 4. Run

```bash
# Terminal 1 — Start server
cd server
npm run dev

# Terminal 2 — Start client
cd client
npm run dev
```

Open **http://localhost:5173** 🎉

---

## 📁 Project Structure

```
isaiverse/
├── client/                    # React + Vite frontend
│   ├── src/
│   │   ├── App.jsx            # Root with routes & layout
│   │   ├── index.css          # Full Spotify design system
│   │   ├── main.jsx           # Entry point
│   │   ├── components/
│   │   │   ├── Sidebar.jsx    # Left nav — logo, search, library
│   │   │   ├── Topbar.jsx     # Top bar — back/fwd, search, user
│   │   │   ├── Player.jsx     # Bottom player bar — full controls
│   │   │   ├── MusicCard.jsx  # Album/playlist card with hover play
│   │   │   └── SongRow.jsx    # Track table row with equalizer
│   │   ├── pages/
│   │   │   ├── Home.jsx       # Home with quick access + sections
│   │   │   ├── Search.jsx     # Browse genres + live search
│   │   │   ├── Library.jsx    # User's library
│   │   │   ├── PlaylistPage.jsx  # Playlist detail with song table
│   │   │   ├── AlbumPage.jsx     # Album detail page
│   │   │   ├── ArtistPage.jsx    # Artist page with hero
│   │   │   ├── Login.jsx         # Login with social buttons
│   │   │   └── Register.jsx      # 4-step signup flow
│   │   ├── context/
│   │   │   ├── PlayerContext.jsx  # Full audio engine (play/pause/seek/vol/shuffle/repeat)
│   │   │   └── AuthContext.jsx    # JWT auth + localStorage persistence
│   │   └── services/
│   │       └── api.js            # Axios instance with JWT interceptor
│   └── package.json
│
└── server/                    # Express + MongoDB backend
    ├── server.js              # Entry + middleware + routes
    ├── seed.js                # Sample data seeder
    ├── .env                   # Environment variables
    ├── config/
    │   └── db.js              # Mongoose connection
    ├── middleware/
    │   └── authMiddleware.js  # JWT verification middleware
    ├── models/
    │   ├── User.js            # User schema (name, email, bcrypt password, liked songs)
    │   ├── Song.js            # Song schema (title, artist, album, cover, audio, duration)
    │   └── Playlist.js        # Playlist schema (name, owner, songs[], public)
    ├── controllers/
    │   ├── authController.js      # register, login, getMe
    │   ├── songController.js      # CRUD + search + play count
    │   └── playlistController.js  # CRUD + add/remove songs
    └── routes/
        ├── authRoutes.js      # POST /register, POST /login, GET /me
        ├── songRoutes.js      # GET/POST/PUT/DELETE /songs
        └── playlistRoutes.js  # CRUD + song management
```

---

## 🎨 Features

### Frontend
- ✅ **Pixel-perfect Spotify UI** — dark theme, green accents, exact spacing
- ✅ **Responsive grid layout** — Sidebar + Main + Player bar
- ✅ **Full audio engine** — play/pause, seek, next/prev, shuffle, repeat (none/all/one), volume, mute
- ✅ **Equalizer animation** — animated bars on currently playing song
- ✅ **Hover play buttons** — cards reveal play button on hover with slide-up animation
- ✅ **Progress scrubber** — click anywhere on bar to seek
- ✅ **Queue management** — plays through song lists
- ✅ **Like system** — heart songs, persists in session
- ✅ **Scroll-aware topbar** — goes opaque with blur on scroll
- ✅ **4-step signup** — with progress indicator + password strength meter
- ✅ **User menu dropdown** — avatar with logout, account links
- ✅ **Skeleton loaders** — shimmer placeholders while fetching
- ✅ **Search** — live filter by title/artist/album
- ✅ **Genre browse** — colourful genre cards
- ✅ **Playlist/Album/Artist pages** — gradient headers, song tables

### Backend
- ✅ **JWT authentication** — secure tokens, 7-day expiry
- ✅ **Bcrypt passwords** — 12 salt rounds, never stored plain
- ✅ **Protected routes** — middleware guards playlist creation, song upload
- ✅ **Full Song CRUD** — GET with search/filter/pagination, POST, PUT, DELETE
- ✅ **Playlist CRUD** — create, update, delete, add/remove songs
- ✅ **Play count tracking** — POST /songs/:id/play
- ✅ **Global error handler** — consistent error responses

---

## 🔌 API Reference

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | — | Register new user |
| POST | `/api/auth/login` | — | Login, get JWT |
| GET | `/api/auth/me` | ✅ | Get current user |

### Songs
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/songs` | — | Get all songs (supports `?search=&genre=&artist=&limit=&page=`) |
| GET | `/api/songs/:id` | — | Get song by ID |
| POST | `/api/songs` | ✅ | Add new song |
| PUT | `/api/songs/:id` | ✅ | Update song |
| DELETE | `/api/songs/:id` | ✅ | Delete song |
| POST | `/api/songs/:id/play` | — | Increment play count |

### Playlists
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/playlists` | ✅ | Get my playlists |
| GET | `/api/playlists/:id` | — | Get playlist (public or owned) |
| POST | `/api/playlists` | ✅ | Create playlist |
| PUT | `/api/playlists/:id` | ✅ | Update playlist |
| DELETE | `/api/playlists/:id` | ✅ | Delete playlist |
| POST | `/api/playlists/:id/songs` | ✅ | Add song to playlist |
| DELETE | `/api/playlists/:id/songs/:songId` | ✅ | Remove song |

---

## 🎵 Adding Music

Since Spotify's actual audio is licensed, you'll need your own audio files. Options:

1. **Self-hosted** — upload `.mp3` files to your server or S3, store the URL in `song.audio`
2. **Free sources** — [Free Music Archive](https://freemusicarchive.org/), [ccMixter](http://ccmixter.org/)
3. **YouTube embeds** — swap `<audio>` for a YouTube iframe in `Player.jsx`

Add songs via API:
```bash
curl -X POST http://localhost:5000/api/songs \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Song Name",
    "artist": "Artist Name",
    "album": "Album",
    "audio": "https://your-cdn.com/song.mp3",
    "cover": "https://your-cdn.com/cover.jpg",
    "duration": 240,
    "year": 2024,
    "genre": "Tamil"
  }'
```

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Vite |
| Styling | Pure CSS with CSS Variables (no Tailwind) |
| State | React Context + useRef (Web Audio API) |
| HTTP | Axios with interceptors |
| Backend | Express 4, Node.js 18 |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |

---

## 🔮 Roadmap / Next Features

- [ ] File upload (Multer + S3/Cloudinary) for songs & covers
- [ ] User profile page with listening history
- [ ] Collaborative playlists (share by link)
- [ ] Music recommendations (genre/artist based)
- [ ] Lyrics display (Genius API)
- [ ] Mobile responsive layout
- [ ] PWA / offline support
- [ ] Admin dashboard to manage songs
