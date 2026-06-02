import { useMemo, useState } from "react";
import "./App.css";

const playlists = [
  {
    id: "haryanvi",
    title: "Haryanvi Rap",
    subtitle: "Desi HR rap vibes",
    language: "Haryanvi",
    spotifyPlaylistId: "37i9dQZF1DWXpuQNEd48No?si=GVVSyCXwR2aTHMUEexmhbw",
  },
  {
    id: "punjabi",
    title: "Punjabi Rap",
    subtitle: "Punjabi hip-hop and street tracks",
    language: "Punjabi",
    spotifyPlaylistId: "0hwzV1YqaNniBKzOEY0Ib8?si=onaiGc7oTtiDx4C4cQtSEg",
  },
  {
    id: "hindi",
    title: "Hindi Rap",
    subtitle: "Indian hip-hop playlist",
    language: "Hindi",
    spotifyPlaylistId:"3X8YiiSv8VREfaDFQ011dv?si=CIVlmDiQRDSwHR9rFOO_mA",
  },
  {
    id: "global",
    title: "Global Rap",
    subtitle: "English and worldwide rap",
    language: "English",
    spotifyPlaylistId: "37i9dQZF1DX2sQHbtx0sdt?si=-pseal2jRS-0EHfb8mtDKw",
  },
];

function getRandomPlaylist() {
  return playlists[Math.floor(Math.random() * playlists.length)];
}

function getDailyPlaylist() {
  const today = new Date();
  const start = new Date(today.getFullYear(), 0, 0);
  const dayNumber = Math.floor((today - start) / (1000 * 60 * 60 * 24));
  return playlists[dayNumber % playlists.length];
}

export default function App() {
  const [currentPlaylist, setCurrentPlaylist] = useState(() =>
    getRandomPlaylist()
  );

  const dailyPlaylist = useMemo(() => getDailyPlaylist(), []);
  const [filter, setFilter] = useState("All");

  const filteredPlaylists =
    filter === "All"
      ? playlists
      : playlists.filter((playlist) => playlist.language === filter);

  return (
    <main className="app">
      <section className="hero">
        <p className="tag">RapStone Playlist Edition</p>
        <h1 className="mainTitle">Desi Rap Playlists</h1>
        <p>
          Haryanvi, Punjabi, Hindi and global rap playlists in a modern stone
          light music website.
        </p>

        <div className="heroButtons">
          <button onClick={() => setCurrentPlaylist(getRandomPlaylist())}>
            Random Playlist
          </button>

          <button onClick={() => setCurrentPlaylist(dailyPlaylist)}>
            Today’s Playlist
          </button>
        </div>
      </section>

      <section className="playerBox">
        <div className="playerHeader">
          <div>
            <p className="smallText">Now Playing Playlist</p>
            <h2>{currentPlaylist.title}</h2>
            <p>
              {currentPlaylist.subtitle} • {currentPlaylist.language}
            </p>
          </div>
        </div>

        <iframe
          title={currentPlaylist.title}
          src={`https://open.spotify.com/embed/playlist/${currentPlaylist.spotifyPlaylistId}`}
          width="100%"
          height="500"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        ></iframe>
      </section>

      <section className="filters">
        {["All", "Haryanvi", "Punjabi", "Hindi", "English"].map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={filter === item ? "active" : ""}
          >
            {item}
          </button>
        ))}
      </section>

      <section className="playlistGrid">
        {filteredPlaylists.map((playlist) => (
          <button
            key={playlist.id}
            className={
              currentPlaylist.id === playlist.id
                ? "playlistCard selected"
                : "playlistCard"
            }
            onClick={() => setCurrentPlaylist(playlist)}
          >
            <span>{playlist.language}</span>
            <strong>{playlist.title}</strong>
            <p>{playlist.subtitle}</p>
          </button>
        ))}
      </section>
    </main>
  );
}