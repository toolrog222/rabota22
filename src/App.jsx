import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [imagesLoaded, setImagesLoaded] = useState({});

  const characters = [
    {
      id: 1,
      name: "Hermione Granger",
      actor: "Emma Watson",
      gender: "female",
      house: "Gryffindor",
      wandCore: "dragon heartstring",
      alive: "yes",
      image: "/images/Hermiona.jpg"
    },
    {
      id: 2,
      name: "Draco Malfoy",
      actor: "Tom Felton",
      gender: "male",
      house: "Slytherin",
      wandCore: "unicorn tail-hair",
      alive: "yes",
      image: "/images/Draco.jpg"
    }
  ];

  useEffect(() => {
    characters.forEach(char => {
      const img = new Image();
      img.src = char.image;
      img.onload = () => {
        setImagesLoaded(prev => ({ ...prev, [char.id]: true }));
      };
    });
  }, []);

  return (
    <div className="app">
      <div className="content-wrapper">
        <h1 className="title">Harry Potter</h1>
        <p className="subtitle">View all characters from the Harry Potter universe</p>
      
        <div className="filters">
          <div className="filter-group">
            <label className="filter-label">Name</label>
            <input 
              type="text"
              className="filter-input"
              placeholder="Enter name..."
            />
          </div>

          <div className="filter-group">
            <label className="filter-label">School</label>
            <select className="filter-select">
              <option value="">Choose one</option>
              <option value="Gryffindor">Gryffindor</option>
              <option value="Slytherin">Slytherin</option>
            </select>
          </div>
        </div>
      </div>

      {/* Линия над карточками, под фильтрами */}
      <hr className="hr" />

      <div className="content-wrapper">
        <div className="characters-grid">
          {characters.map(char => (
            <div key={char.id} className="character-card">
              <div className="card-image-wrapper">
                {!imagesLoaded[char.id] && (
                  <div className="image-placeholder"></div>
                )}
                <img 
                  src={char.image} 
                  alt={char.name}
                  className="card-image"
                  style={{ display: imagesLoaded[char.id] ? 'block' : 'none' }}
                  onLoad={() => {
                    setImagesLoaded(prev => ({ ...prev, [char.id]: true }));
                  }}
                  onError={(e) => {
                    console.error(`Ошибка загрузки: ${char.image}`);
                    e.target.src = 'https://via.placeholder.com/400x300/CCCCCC/666666?text=No+Image';
                    setImagesLoaded(prev => ({ ...prev, [char.id]: true }));
                  }}
                />
              </div>
              
              <h3 className="character-name">{char.name}</h3>
              
              <p className="character-info">
                <span className="label">Actor:</span> {char.actor}
              </p>
              
              <p className="character-info">
                <span className="label">Gender:</span> {char.gender}
              </p>
              
              <p className="character-info">
                <span className="label">House:</span> {char.house}
              </p>
              
              <p className="character-info">
                <span className="label">Wand core:</span> {char.wandCore}
              </p>
              
              <p className="character-info">
                <span className="label">Alive:</span> {char.alive}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;