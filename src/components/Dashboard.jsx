import React, { useState, useEffect } from 'react';
import CharacterCard from './CharacterCard';

const Dashboard = () => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  // Fetch data from Rick and Morty API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://rickandmortyapi.com/api/character');
        const data = await response.json();
        setCharacters(data.results);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredCharacters = characters.filter(char => 
    char.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div style={{ width: '100%' }}>
      <div className="controls" style={{ marginBottom: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '15px' }}>
        <input 
          type="text" 
          placeholder="🔍 Buscar personaje..." 
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ 
            padding: '15px 25px', 
            width: '100%', 
            maxWidth: '500px', 
            fontSize: '18px', 
            borderRadius: '50px',
            border: '2px solid #555',
            backgroundColor: '#333',
            color: 'white',
            outline: 'none',
            transition: 'border-color 0.3s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#ff9800'}
          onBlur={(e) => e.target.style.borderColor = '#555'}
        />
        <div style={{ color: '#9e9e9e', fontSize: '0.9rem' }}>
          <span>Encontrados: {filteredCharacters.length}</span>
        </div>
      </div>

      {loading ? (
        <div style={{ fontSize: '1.5rem', marginTop: '50px', color: '#ff9800' }}>Cargando portal interdimensional...</div>
      ) : (
        <div className="card-grid">
          {filteredCharacters.map(char => (
            <CharacterCard key={char.id} character={char} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
