function ArtistList({ artists }) {
    return (
      <section>
        <h2>Artistas</h2>
  
        {artists.map((artist) => (
          <article
            key={artist.idArtist}
            style={{
              border: "1px solid #ccc",
              padding: "16px",
              marginBottom: "16px",
              maxWidth: "400px",
            }}
          >
            <h3>{artist.strArtist}</h3>
  
            {/* Imagen del artista */}
            {artist.strArtistThumb ? (
              <img
                src={artist.strArtistThumb}
                alt={artist.strArtist}
                style={{ width: "100%", marginBottom: "8px" }}
              />
            ) : (
              <p>Sin imagen disponible</p>
            )}
  
            <p>
              <strong>Género:</strong> {artist.strGenre || "No informado"}
            </p>
  
            <p>
              <strong>País:</strong> {artist.strCountry || "No informado"}
            </p>
          </article>
        ))}
      </section>
    );
  }
  
  export default ArtistList;