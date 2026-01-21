import { useState, useEffect } from "react";
import ArtistList from "./components/ArtistList";
import ArtistCounter from "./components/ArtistCounter";

function App() {
  // 1️⃣ Estados
  const [showArtists, setShowArtists] = useState(false);
  const [artists, setArtists] = useState([]);
  const [search, setSearch] = useState("");


  // 2️⃣ Fetch a la API (esto va AQUÍ, dentro del componente)
  useEffect(() => {
    fetch("https://www.theaudiodb.com/api/v1/json/2/search.php?s=Inti-Illimani")
      .then((response) => response.json())
      .then((data) => {
        setArtists(data.artists || []);
      })
      .catch((error) => {
        console.error("Error al obtener artistas:", error);
      });
  }, []);

  const filteredArtists = artists.filter((artist) =>
    artist.strArtist.toLowerCase().includes(search.toLowerCase())
  );
  
  // 3️⃣ Render
  return (
    <>
      <h1>Proyecto 5 – Música Chilena</h1>

      <ArtistCounter total={artists.length} />

      <button onClick={() => setShowArtists(!showArtists)}>
        {showArtists ? "Ocultar artistas" : "Mostrar artistas"}
      </button>

      <input
        type="text"
        placeholder="Buscar artista..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {showArtists && <ArtistList artists={filteredArtists} />}

      </>
  );
}

export default App;
