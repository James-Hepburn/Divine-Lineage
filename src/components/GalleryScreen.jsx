import React, { useState } from 'react';
import Card from './Card';
import { CARD_DATABASE } from '../data/cards';
import './GalleryScreen.css';

export default function GalleryScreen({ username, onBackToMenu }) {
  const [activePantheon, setActivePantheon] = useState('All');
  const [activeType, setActiveType] = useState('All');

  const filteredCards = CARD_DATABASE.filter((card) => {
    const matchesPantheon = activePantheon === 'All' || card.pantheon === activePantheon;
    const matchesType = activeType === 'All' || card.type === activeType;
    return matchesPantheon && matchesType;
  });

  return (
    <div className="gallery-container">
      {/* Top Bar */}
      <header className="gallery-header">
        <div className="gallery-title-group">
          <h1>DIVINE LINEAGE</h1>
          <p>Available Decks</p>
        </div>
        <button onClick={onBackToMenu} className="back-button">← Back to Menu</button>
      </header>

      {/* Filter Toolbar */}
      <div className="filter-bar">
        <div className="filter-group">
          <label>Pantheon:</label>
          {['All', 'Greek', 'Roman', 'Egyptian', 'Norse'].map((p) => (
            <button
              key={p}
              className={`filter-btn ${activePantheon === p ? 'active' : ''}`}
              onClick={() => setActivePantheon(p)}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="filter-group">
          <label>Type:</label>
          {['All', 'Land', 'Creature', 'Spell'].map((t) => (
            <button
              key={t}
              className={`filter-btn ${activeType === t ? 'active' : ''}`}
              onClick={() => setActiveType(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      <main className="gallery-grid">
        {filteredCards.map((card) => (
          <div key={card.id} className="card-wrapper">
            <Card card={card} />
          </div>
        ))}
      </main>
    </div>
  );
}