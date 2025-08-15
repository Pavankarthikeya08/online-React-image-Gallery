import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const handleInput = (e) => setQuery(e.target.value);

  const searchImages = async () => {
    if (!query) return;
    try {
      const res = await axios.get(
        `https://api.unsplash.com/search/photos?query=${query}&client_id=unS1InJ1qGaI_nLH49WbbhMw8vkw40HCKlBOrsm0kUg`
      );
      setImages(res.data.results);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="app">
      <h1>React Image Gallery</h1>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search images..."
          value={query}
          onChange={handleInput}
          onKeyDown={(e) => e.key === 'Enter' && searchImages()}
        />
        <button onClick={searchImages}>Search</button>
      </div>

      <div className="gallery">
        {images.map((img) => (
          <div
            key={img.id}
            className="image-card"
            onClick={() => setSelected(img.urls.full)}
          >
            <img src={img.urls.small} alt={img.alt_description} loading="lazy" />
          </div>
        ))}
      </div>

      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <img src={selected} alt="Selected" />
        </div>
      )}
    </div>
  );
}

export default App;
