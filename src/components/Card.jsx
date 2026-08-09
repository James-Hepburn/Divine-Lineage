import React from 'react';
import './Card.css';

export default function Card({ card, onClick, isSelected, isTapped, isPlayable, compact }) {
  if (!card) return null;

  const isCreature = card.type === 'Creature';
  const isLand = card.type === 'Land';
  const pantheonClass = `pantheon-${card.pantheon.toLowerCase()}`;

  return (
    <div 
      className={`card-frame ${pantheonClass} ${compact ? 'compact-board-card' : ''} ${isSelected ? 'selected' : ''} ${isTapped ? 'tapped-overlay' : ''} ${isPlayable ? 'playable-highlight' : ''}`}
      onClick={() => onClick && onClick(card)}
    >
      {isTapped && <div className="tapped-symbol">↻</div>}

      <div className="card-header">
        <span className="card-name">{card.name}</span>
        {!isLand && <span className="card-cost">{card.cost}</span>}
      </div>

      <div className="card-art-container">
        <img src={card.art} alt={card.name} className="card-art" draggable={false} />
      </div>

      <div className="card-type-bar">
        <span>{card.type}</span>
      </div>

      {!compact && (
        <div className="card-text-box">
          <p>{card.description}</p>
        </div>
      )}

      {isCreature && (
        <div className="card-stats">
          {card.power}/{card.toughness}
        </div>
      )}
    </div>
  );
}