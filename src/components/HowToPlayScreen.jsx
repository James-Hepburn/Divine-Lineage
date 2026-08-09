import React, { useState } from 'react';
import './HowToPlayScreen.css';

export default function HowToPlayScreen({ onBackToMenu }) {
  const [activeTab, setActiveTab] = useState('phases');

  return (
    <div className="rules-container">
      {/* Header */}
      <header className="rules-header">
        <div className="rules-title-group">
          <h1>DIVINE LINEAGE</h1>
          <p>Rules & Game Mechanics Guide</p>
        </div>
        <button onClick={onBackToMenu} className="back-button">← Back to Menu</button>
      </header>

      {/* Navigation Tabs */}
      <nav className="rules-nav">
        <button 
          className={`tab-btn ${activeTab === 'phases' ? 'active' : ''}`}
          onClick={() => setActiveTab('phases')}
        >
          Turn Structure
        </button>
        <button 
          className={`tab-btn ${activeTab === 'zones' ? 'active' : ''}`}
          onClick={() => setActiveTab('zones')}
        >
          Board Zones
        </button>
        <button 
          className={`tab-btn ${activeTab === 'pantheons' ? 'active' : ''}`}
          onClick={() => setActiveTab('pantheons')}
        >
          Pantheon Playstyles
        </button>
      </nav>

      {/* Content Area */}
      <main className="rules-content">
        {activeTab === 'phases' && (
          <div className="rules-section">
            <h2>Turn Phases</h2>
            <div className="rules-grid">
              <div className="rule-card">
                <span className="phase-num">1</span>
                <h3>Untap & Draw</h3>
                <p>All tapped Lands and Units refresh. Draw 1 card from your 60-card deck at the start of your turn.</p>
              </div>
              <div className="rule-card">
                <span className="phase-num">2</span>
                <h3>Main Phase 1</h3>
                <p>Play 1 Land card per turn to gain Favor (Mana). Spend Favor to summon Units or cast divine Spells.</p>
              </div>
              <div className="rule-card">
                <span className="phase-num">3</span>
                <h3>Combat Phase</h3>
                <p>Declare your attacking Units. The defender chooses which Units block. Damage is dealt simultaneously.</p>
              </div>
              <div className="rule-card">
                <span className="phase-num">4</span>
                <h3>Main Phase 2</h3>
                <p>Cast remaining Spells or play additional Units with your leftover Favor before passing the turn.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'zones' && (
          <div className="rules-section">
            <h2>Board Layout</h2>
            <div className="rules-list">
              <div className="zone-item">
                <h3>Hand</h3>
                <p>Holds up to 7 cards. Cards cost Favor to cast onto the battlefield.</p>
              </div>
              <div className="zone-item">
                <h3>Mana Zone (Temple)</h3>
                <p>Where your played Lands reside. Tapping a Land provides 1 Favor for the turn.</p>
              </div>
              <div className="zone-item">
                <h3>Battlefield</h3>
                <p>Your active army zone. Units summoned here can attack enemy units or the opposing God directly.</p>
              </div>
              <div className="zone-item">
                <h3>Graveyard (Underworld)</h3>
                <p>Destroyed units and spent spells are placed here. Essential for Egyptian reanimation abilities!</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pantheons' && (
            <div className="rules-section">
                <h2>The Four Pantheons</h2>
                <div className="pantheon-rules-grid">
                <div className="p-card greek">
                    <h3>Greek Pantheon</h3>
                    <p className="p-identity"><strong>Identity:</strong> Tempo, Direct Damage & Synergies</p>
                    <p className="p-description">Uses powerful legendary heroes like Heracles alongside direct damage spells like Zeus Bolt to control combat flow.</p>
                </div>
                <div className="p-card roman">
                    <h3>Roman Pantheon</h3>
                    <p className="p-identity"><strong>Identity:</strong> Defensive Formations & Buffs</p>
                    <p className="p-description">Focuses on tactical order, impenetrable defenses, and units gaining power when standing side-by-side.</p>
                </div>
                <div className="p-card egyptian">
                    <h3>Egyptian Pantheon</h3>
                    <p className="p-identity"><strong>Identity:</strong> Graveyard Control & Resurrections</p>
                    <p className="p-description">Sacrifices low-cost units to bring mighty mythical beasts and mummies back from the Underworld.</p>
                </div>
                <div className="p-card norse">
                    <h3>Norse Pantheon</h3>
                    <p className="p-identity"><strong>Identity:</strong> Aggro, Rage & Valhalla Triggers</p>
                    <p className="p-description">Fierce warriors that gain attack power when taking damage or when fallen allies enter Valhalla.</p>
                </div>
                </div>
            </div>
            )}
      </main>
    </div>
  );
}