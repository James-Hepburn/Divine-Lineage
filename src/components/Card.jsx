import React from 'react';
import './Card.css';

export default function Card({ card, onClick, isSelected, isTapped }) {
  if (!card) return null;

  const isCreature = card.type === 'Creature';
  const isLand = card.type === 'Land';
  const pantheonClass = `pantheon-${card.pantheon.toLowerCase()}`;

  return (
    <div 
      className={`card-frame ${pantheonClass} ${isSelected ? 'selected' : ''} ${isTapped ? 'tapped' : ''}`}
      onClick={() => onClick && onClick(card)}
    >
      <div className="card-header">
        <span className="card-name">{card.name}</span>
        {!isLand && <span className="card-cost">{card.cost}</span>}
      </div>

      <div className="card-art-container">
        <img 
          src={card.art} 
          alt={card.name} 
          className="card-art"
          draggable={false} /* Disables native image dragging */
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/200x150?text=Card+Art';
          }}
        />
      </div>

      <div className="card-type-bar">
        <span>{card.pantheon} • {card.type}</span>
      </div>

      <div className="card-text-box">
        <p>{card.description}</p>
      </div>

      {isCreature && (
        <div className="card-stats">
          {card.power}/{card.toughness}
        </div>
      )}
    </div>
  );
}