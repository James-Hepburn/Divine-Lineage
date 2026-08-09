import React, { useState } from 'react';
import Card from './Card';
import { createInitialGameState, playLand, playCard } from '../utils/gameEngine';
import { runAITurn } from '../utils/aiLogic';
import './GameBoard.css';

export default function GameBoard({ playerPantheon, onExitGame }) {
  const [gameState, setGameState] = useState(() => 
    createInitialGameState(playerPantheon || 'Greek', 'Norse')
  );
  const [inspectedCard, setInspectedCard] = useState(null);

  const isPlayerTurn = gameState.activePlayer === 'player';
  const playerUntappedLands = gameState.player.lands.filter(l => !l.tapped).length;
  const opponentUntappedLands = gameState.opponent.lands.filter(l => !l.tapped).length;

  const isCardPlayable = (card) => {
    if (!isPlayerTurn) return false;
    if (card.type === 'Land') {
      return gameState.player.landsPlayedThisTurn < 1;
    }
    return card.cost <= playerUntappedLands;
  };

  const handleCardClick = (card) => {
    if (!isPlayerTurn) return;

    if (card.type === 'Land') {
      setGameState(prev => playLand(prev, 'player', card.instanceId));
    } else {
      setGameState(prev => playCard(prev, 'player', card.instanceId));
    }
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
            <div className="phase-indicator">{gameState.activePlayer.toUpperCase()}'S TURN</div>
        </header>

      <div className="arena-container">
        {/* Opponent Row */}
        <div className="player-row">
          <div className="lands-sidebar">
            {gameState.opponent.lands.map(land => (
              <Card 
                key={land.instanceId} 
                card={land} 
                isTapped={land.tapped} 
                onInspect={setInspectedCard} 
                compact={true} 
              />
            ))}
          </div>
          <div className="main-battle-zone">
            <div className="stats-bar">
              <span>AI ({gameState.opponent.pantheon})</span>
              <span className="hp-badge">HP: {gameState.opponent.hp}</span>
              <span>Mana: {opponentUntappedLands}/{gameState.opponent.lands.length}</span>
            </div>
            <div className="battlefield">
              {gameState.opponent.battlefield.map(unit => (
                <Card 
                  key={unit.instanceId} 
                  card={unit} 
                  isTapped={unit.tapped} 
                  onInspect={setInspectedCard} 
                  compact={true} 
                />
              ))}
            </div>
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

        {/* Player Row */}
        <div className="player-row">
          <div className="lands-sidebar">
            {gameState.player.lands.map(land => (
              <Card 
                key={land.instanceId} 
                card={land} 
                isTapped={land.tapped} 
                onInspect={setInspectedCard} 
                compact={true} 
              />
            ))}
          </div>
          <div className="main-battle-zone">
            <div className="battlefield">
              {gameState.player.battlefield.map(unit => (
                <Card 
                  key={unit.instanceId} 
                  card={unit} 
                  isTapped={unit.tapped} 
                  onInspect={setInspectedCard} 
                  compact={true} 
                />
              ))}
            </div>

            {/* Overlapping Player Hand */}
            <div className="hand-row">
              {gameState.player.hand.map(card => (
                <div key={card.instanceId} className="hand-card-wrapper">
                  <Card 
                    card={card} 
                    onClick={handleCardClick}
                    isPlayable={isCardPlayable(card)}
                    onInspect={setInspectedCard}
                  />
                </div>
              ))}
            </div>

            <div className="stats-bar">
              <span>{gameState.player.pantheon} Hero</span>
              <span className="hp-badge">HP: {gameState.player.hp}</span>
              <span>Mana: {playerUntappedLands}/{gameState.player.lands.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Inspection Modal Overlay */}
      {inspectedCard && (
        <div className="card-modal-overlay" onClick={() => setInspectedCard(null)}>
          <div className="card-modal-content">
            <Card card={inspectedCard} />
          </div>
        </div>
      )}
    </div>
  );
}