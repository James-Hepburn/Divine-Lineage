import React, { useState } from 'react';
import Card from './Card';
import { createInitialGameState, playLand, tapLand, playCard } from '../utils/gameEngine';
import { runAITurn } from '../utils/aiLogic';
import './GameBoard.css';

export default function GameBoard({ playerPantheon, onExitGame }) {
  const [gameState, setGameState] = useState(() => 
    createInitialGameState(playerPantheon || 'Greek', 'Norse')
  );

  const isPlayerTurn = gameState.activePlayer === 'player';

  const handleCardClick = (card) => {
    if (!isPlayerTurn) return;

    if (card.type === 'Land') {
      setGameState(prev => playLand(prev, 'player', card.instanceId));
    } else {
      setGameState(prev => playCard(prev, 'player', card.instanceId));
    }
  };

  const handleLandTap = (land) => {
    if (!isPlayerTurn) return;
    setGameState(prev => tapLand(prev, 'player', land.instanceId));
  };

  const handleEndTurn = () => {
    if (!isPlayerTurn) return;

    setGameState(prev => ({ ...prev, activePlayer: 'opponent' }));

    setTimeout(() => {
      setGameState(prev => runAITurn(prev));
    }, 1000);
  };

  return (
    <div className="game-board">
      <header className="board-header">
        <button onClick={onExitGame} className="exit-btn">Concede Match</button>
        <div className="phase-indicator">Turn {gameState.turn} — {gameState.activePlayer.toUpperCase()}'s Turn</div>
      </header>

      <div className="arena-container">
        {/* Opponent Zone */}
        <div className="player-zone opponent-zone">
          <div className="stats-bar">
            <span>AI ({gameState.opponent.pantheon})</span>
            <span className="hp-badge">HP: {gameState.opponent.hp}</span>
            <span>Favor: {gameState.opponent.favor}</span>
          </div>
          <div className="battlefield">
            {gameState.opponent.battlefield.map(unit => (
              <div key={unit.instanceId} className="zone-card-scaled">
                <Card card={unit} isTapped={unit.tapped} />
              </div>
            ))}
          </div>
        </div>

        {/* Center Divider */}
        <div className="field-divider">
          <button 
            className="end-turn-btn" 
            disabled={!isPlayerTurn} 
            onClick={handleEndTurn}
          >
            {isPlayerTurn ? 'END TURN' : 'AI THINKING...'}
          </button>
        </div>

        {/* Player Zone */}
        <div className="player-zone">
          <div className="battlefield">
            {gameState.player.battlefield.map(unit => (
              <div key={unit.instanceId} className="zone-card-scaled">
                <Card card={unit} isTapped={unit.tapped} />
              </div>
            ))}
          </div>

          {/* Player Lands */}
          <div className="lands-row">
            {gameState.player.lands.map(land => (
              <div key={land.instanceId} className="zone-card-scaled" onClick={() => handleLandTap(land)}>
                <Card card={land} isTapped={land.tapped} />
              </div>
            ))}
          </div>

          {/* Player Hand */}
          <div className="hand-row">
            {gameState.player.hand.map(card => (
              <div key={card.instanceId} className="hand-card-wrapper zone-card-scaled">
                <Card card={card} onClick={handleCardClick} />
              </div>
            ))}
          </div>

          <div className="stats-bar">
            <span>{gameState.player.pantheon} Hero</span>
            <span className="hp-badge">HP: {gameState.player.hp}</span>
            <span>Favor: {gameState.player.favor}</span>
          </div>
        </div>
      </div>
    </div>
  );
}