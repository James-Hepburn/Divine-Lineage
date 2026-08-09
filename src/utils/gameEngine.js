import { generateStandardDeck } from '../data/cards';

// Helper to shuffle a deck
export const shuffleDeck = (array) => {
  const deck = [...array];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
};

// Initialize game state for two players (Player & Opponent/AI)
export const createInitialGameState = (playerPantheon, opponentPantheon) => {
  const playerDeck = shuffleDeck(generateStandardDeck(playerPantheon));
  const opponentDeck = shuffleDeck(generateStandardDeck(opponentPantheon));

  return {
    turn: 1,
    activePlayer: 'player', // 'player' | 'opponent'
    phase: 'MAIN', // 'MAIN' | 'COMBAT' | 'END'
    player: {
      pantheon: playerPantheon,
      hp: 20,
      deck: playerDeck.slice(7),
      hand: playerDeck.slice(0, 7),
      battlefield: [], // Units in play
      lands: [], // Lands in play
      graveyard: [],
      favor: 0,
      landsPlayedThisTurn: 0
    },
    opponent: {
      pantheon: opponentPantheon,
      hp: 20,
      deck: opponentDeck.slice(7),
      hand: opponentDeck.slice(0, 7),
      battlefield: [],
      lands: [],
      graveyard: [],
      favor: 0,
      landsPlayedThisTurn: 0
    },
    winner: null
  };
};

// Handle playing a land card
export const playLand = (state, playerType, cardInstanceId) => {
  const target = state[playerType];
  if (target.landsPlayedThisTurn >= 1) return state; // Max 1 land per turn

  const cardIndex = target.hand.findIndex(c => c.instanceId === cardInstanceId);
  if (cardIndex === -1) return state;

  const card = target.hand[cardIndex];
  const newHand = [...target.hand];
  newHand.splice(cardIndex, 1);

  return {
    ...state,
    [playerType]: {
      ...target,
      hand: newHand,
      lands: [...target.lands, { ...card, tapped: false }],
      landsPlayedThisTurn: 1
    }
  };
};

// Handle tapping land for favor
export const tapLand = (state, playerType, cardInstanceId) => {
  const target = state[playerType];
  const landIndex = target.lands.findIndex(c => c.instanceId === cardInstanceId);
  if (landIndex === -1 || target.lands[landIndex].tapped) return state;

  const newLands = [...target.lands];
  newLands[landIndex] = { ...newLands[landIndex], tapped: true };

  return {
    ...state,
    [playerType]: {
      ...target,
      lands: newLands,
      favor: target.favor + 1
    }
  };
};

// Handle playing a creature or spell with Auto-Tapping Lands
export const playCard = (state, playerType, cardInstanceId) => {
  const target = state[playerType];
  const card = target.hand.find(c => c.instanceId === cardInstanceId);

  if (!card) return state;

  // Count untapped lands
  const untappedLands = target.lands.filter(l => !l.tapped);
  if (untappedLands.length < card.cost) return state; // Not enough mana

  // Auto-tap required number of lands
  let remainingCostToPay = card.cost;
  const updatedLands = target.lands.map(land => {
    if (!land.tapped && remainingCostToPay > 0) {
      remainingCostToPay--;
      return { ...land, tapped: true };
    }
    return land;
  });

  const newHand = target.hand.filter(c => c.instanceId !== cardInstanceId);

  if (card.type === 'Creature') {
    return {
      ...state,
      [playerType]: {
        ...target,
        hand: newHand,
        lands: updatedLands,
        battlefield: [...target.battlefield, { ...card, tapped: true, currentHp: card.toughness }]
      }
    };
  }

  // Spells resolve directly to graveyard
  return {
    ...state,
    [playerType]: {
      ...target,
      hand: newHand,
      lands: updatedLands,
      graveyard: [...target.graveyard, card]
    }
  };
};