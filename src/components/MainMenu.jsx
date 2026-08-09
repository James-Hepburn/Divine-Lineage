import React from 'react';
import './MainMenu.css';

export default function MainMenu({ username, onNavigate, onLogout }) {
  return (
    <div className="menu-container">
      <header className="menu-header">
        <div className="user-info">
          <p>Champion: <span>{username}</span></p>
        </div>
        <button onClick={onLogout} className="logout-btn">Log Out</button>
      </header>

      <main className="menu-content">
        <h1 className="menu-title">DIVINE LINEAGE</h1>
        <p className="menu-subtitle">Clash of the Ancient Pantheons</p>

        <div className="menu-actions">
          <button 
            className="menu-btn btn-play"
            onClick={() => onNavigate('play')}
          >
            <span>PLAY vs AI</span>
          </button>

          <button 
            className="menu-btn btn-decks"
            onClick={() => onNavigate('gallery')}
          >
            <span>VIEW ALL DECKS & CARDS</span>
          </button>

          <button 
            className="menu-btn btn-rules"
            onClick={() => onNavigate('rules')}
          >
            <span>HOW TO PLAY</span>
          </button>
        </div>
      </main>
    </div>
  );
}