function ArtistList({ artists }) {
    return (
      <section>
        <h2>Artistas</h2>
  
        {artists.length === 0 ? (
          <p>No hay artistas para mostrar</p>
        ) : (
          <ul>
            {artists.map((artist) => (
              <li key={artist.idArtist}>
                <strong>{artist.strArtist}</strong>
                {artist.strGenre && ` – ${artist.strGenre}`}
              </li>
            ))}
          </ul>
        )}
      </section>
    );
  }
  
  export default ArtistList;
  