import { useState, useEffect } from 'react';
import './Favorite.css';

function Favorite() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem('favorites')) || [];
    setFavorites(storedFavorites);

    const handleStorageUpdate = () => {
      const updatedFavorites = JSON.parse(localStorage.getItem('favorites')) || [];
      setFavorites(updatedFavorites);
    };

    window.addEventListener("favoritesUpdated", handleStorageUpdate);
    return () => window.removeEventListener("favoritesUpdated", handleStorageUpdate);
  }, []);

  const handleRemove = (key) => {
    const updated = favorites.filter(item => item.key !== key);
    setFavorites(updated);
    localStorage.setItem('favorites', JSON.stringify(updated));
    window.dispatchEvent(new Event("favoritesUpdated"));
  };

  const handleClearFavorites = () => {
    localStorage.removeItem('favorites');
    setFavorites([]);
    window.dispatchEvent(new Event("favoritesUpdated"));
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4 fw-bold text-dark text-center">❤ Your Favorites</h2>

      {favorites.length === 0 ? (
        <p className="text-dark text-center"><b>No books in favorites.</b></p>
      ) : (
        <>
          <div className="mb-4 text-end">
            <button
              className="btn btn-outline-secondary btn-lg px-4 shadow mt-3"
              onClick={handleClearFavorites}
            >
              🗑 Clear All
            </button>
          </div>

          <div className="row row-cols-1 row-cols-md-3 g-4">
            {favorites.map((item) => (
              <div className="col" key={item.key}>
                <div className="custom-card h-100 text-white d-flex flex-column justify-content-between">
                  <div className="text-center p-3">
                    {item.cover ? (
                      <img
                        src={`https://covers.openlibrary.org/b/id/${item.cover}-M.jpg`}
                        className="book-img img-fluid rounded"
                        alt={item.title}
                      />
                    ) : (
                      <div className="text-muted">No Image</div>
                    )}
                  </div>
                  <div className="px-3 pb-3 text-center d-flex flex-column justify-content-between flex-grow-1">
                    <h5 className="mb-3">{item.title}</h5>
                    <button
                      className="btn btn-outline-light mt-3"
                      onClick={() => handleRemove(item.key)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Favorite;
