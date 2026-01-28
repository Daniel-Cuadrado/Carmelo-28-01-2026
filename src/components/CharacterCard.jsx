import React from 'react';

const CharacterCard = ({ character }) => {
  const statusColor = character.status === 'Alive' ? 'green' : character.status === 'Dead' ? 'red' : 'gray';

  return (
    <div style={{ 
      border: 'none', 
      borderRadius: '15px', 
      overflow: 'hidden',
      backgroundColor: '#3c3e44',
      textAlign: 'left',
      boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
      transition: 'transform 0.2s ease',
      cursor: 'default'
    }}
    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <img 
        src={character.image} 
        alt={character.name} 
        style={{ width: '100%', height: '300px', objectFit: 'cover', display: 'block' }} 
      />
      <div style={{ padding: '1.5rem' }}>
        <h2 style={{ 
          margin: '0 0 10px 0', 
          fontSize: '1.5rem', 
          fontWeight: '800',
          color: '#f5f5f5',
          lineHeight: '1.1' 
        }}>
          {character.name}
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
          <span style={{ 
            height: '10px', 
            width: '10px', 
            borderRadius: '50%', 
            backgroundColor: statusColor,
            marginRight: '8px',
            display: 'inline-block',
            boxShadow: `0 0 5px ${statusColor}`
          }}></span>
          <span style={{ color: '#fff', fontWeight: '500' }}>{character.status} - {character.species}</span>
        </div>
        
        <div style={{ fontSize: '0.9rem', color: '#9e9e9e', marginBottom: '10px' }}>
          <p style={{ margin: '0 0 5px 0' }}>Última ubicación conocida:</p>
          <p style={{ margin: 0, color: '#f5f5f5', fontSize: '1.1rem' }}>{character.location.name}</p>
        </div>
      </div>
    </div>
  );
};

export default CharacterCard;
