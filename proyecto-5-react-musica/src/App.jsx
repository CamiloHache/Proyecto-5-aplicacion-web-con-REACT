import { useState, useEffect } from "react";
import ArtistList from "./components/ArtistList";
import ArtistCounter from "./components/ArtistCounter";

function App() {
  // Estados
  const [showArtists, setShowArtists] = useState(false);
  const [artists, setArtists] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);



  // Fetch a la API (esto va AQUÍ, dentro del componente)
  useEffect(() => {
    fetch("https://www.theaudiodb.com/api/v1/json/2/search.php?s=Metallica")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error en la respuesta de la API");
        }
        return response.json();
      })
      .then((data) => {
        setArtists(data.artists || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error al obtener artistas:", error);
        setError("No se pudieron cargar los artistas");
        setLoading(false);
      });
  }, []);
  

  const filteredArtists = artists.filter((artist) =>
    artist.strArtist.toLowerCase().includes(search.toLowerCase())
  );
  
  // Render
  return (
    <>
      <h1>Proyecto 5 – Buscador de Artistas Musicales</h1>
      <p>Explora información de artistas usando una API pública</p>

      <ArtistCounter total={artists.length} />

      {loading && <p>Cargando artistas...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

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
