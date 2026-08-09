import { playLand, playCard } from './gameEngine';

export const runAITurn = (state) => {
  let currentState = { ...state };

  // Helper to draw 1 card from deck to hand
  const drawCard = (playerObj) => {
    if (playerObj.deck.length === 0) return playerObj;
    const [topCard, ...remainingDeck] = playerObj.deck;
    return {
      ...playerObj,
      deck: remainingDeck,
      hand: [...playerObj.hand, topCard]
    };
  };

  // 1. AI START TURN: Untap AI lands & creatures, draw 1 card
  const refreshedAILands = currentState.opponent.lands.map(l => ({ ...l, tapped: false }));
  const refreshedAICreatures = currentState.opponent.battlefield.map(c => ({ ...c, tapped: false }));
  
  currentState.opponent = drawCard({
    ...currentState.opponent,
    lands: refreshedAILands,
    battlefield: refreshedAICreatures,
    landsPlayedThisTurn: 0
  });

  // 2. AI Play Land if available
  const landInHand = currentState.opponent.hand.find(c => c.type === 'Land');
  if (landInHand && currentState.opponent.landsPlayedThisTurn < 1) {
    currentState = playLand(currentState, 'opponent', landInHand.instanceId);
  }

  // 3. AI Cast highest affordable creature
  const untappedMana = currentState.opponent.lands.filter(l => !l.tapped).length;
  const affordableCreatures = currentState.opponent.hand
    .filter(c => c.type === 'Creature' && c.cost <= untappedMana)
    .sort((a, b) => b.cost - a.cost);

  if (affordableCreatures.length > 0) {
    currentState = playCard(currentState, 'opponent', affordableCreatures[0].instanceId);
  }

  // 4. AI Combat Phase: Attack with untapped creatures
  let damageDealt = 0;
  const finalAIBattlefield = currentState.opponent.battlefield.map(unit => {
    if (!unit.tapped) {
      damageDealt += unit.power;
      return { ...unit, tapped: true }; // Tap after attacking
    }
    return unit;
  });

  const newPlayerHp = Math.max(0, currentState.player.hp - damageDealt);

  // 5. PLAYER START TURN: Untap player lands & creatures, draw 1 card
  const refreshedPlayerLands = currentState.player.lands.map(l => ({ ...l, tapped: false }));
  const refreshedPlayerCreatures = currentState.player.battlefield.map(c => ({ ...c, tapped: false }));

  const finalPlayerObj = drawCard({
    ...currentState.player,
    hp: newPlayerHp,
    lands: refreshedPlayerLands,
    battlefield: refreshedPlayerCreatures,
    landsPlayedThisTurn: 0
  });

  return {
    ...currentState,
    turn: currentState.turn + 1,
    player: finalPlayerObj,
    opponent: {
      ...currentState.opponent,
      battlefield: finalAIBattlefield
    },
    activePlayer: 'player',
    phase: 'MAIN',
    winner: newPlayerHp <= 0 ? 'opponent' : currentState.winner
  };
};