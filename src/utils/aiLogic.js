import { playLand, tapLand, playCard } from './gameEngine';

export const runAITurn = (state) => {
  let currentState = { ...state };
  const ai = currentState.opponent;

  // 1. Play Land if available
  const landInHand = ai.hand.find(c => c.type === 'Land');
  if (landInHand && ai.landsPlayedThisTurn < 1) {
    currentState = playLand(currentState, 'opponent', landInHand.instanceId);
  }

  // 2. Tap all untapped lands for Favor
  currentState.opponent.lands.forEach(land => {
    if (!land.tapped) {
      currentState = tapLand(currentState, 'opponent', land.instanceId);
    }
  });

  // 3. Cast highest-cost creature affordable
  const affordableCreatures = currentState.opponent.hand
    .filter(c => c.type === 'Creature' && c.cost <= currentState.opponent.favor)
    .sort((a, b) => b.cost - a.cost);

  if (affordableCreatures.length > 0) {
    currentState = playCard(currentState, 'opponent', affordableCreatures[0].instanceId);
  }

  // 4. Combat Phase: Attack with untapped non-summoning sick units
  let damageDealt = 0;
  const newBattlefield = currentState.opponent.battlefield.map(unit => {
    if (!unit.tapped) {
      damageDealt += unit.power;
      return { ...unit, tapped: true };
    }
    return unit;
  });

  // Apply damage to Player's God
  const newPlayerHp = Math.max(0, currentState.player.hp - damageDealt);

  return {
    ...currentState,
    player: {
      ...currentState.player,
      hp: newPlayerHp
    },
    opponent: {
      ...currentState.opponent,
      battlefield: newBattlefield
    },
    // Pass turn back to player
    activePlayer: 'player',
    phase: 'MAIN',
    winner: newPlayerHp <= 0 ? 'opponent' : currentState.winner
  };
};