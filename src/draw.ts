import { probabilityScoreSpecies } from "./probabilities.js";
import { decideDraw } from "./probabilities.js";
import type { Card, Hand, move, playerState, species } from "./types.js";

function randomDrawMove(state: playerState<move>) {
  const options = [];
  if (state.deck > 0) {
    options.push(0);
  }
  if (state.discard.length > 0) {
    options.push(1);
  }
  if (state.opponentDiscard.length > 0) {
    options.push(2);
  }

  const randomIndex = Math.floor(Math.random() * options.length);
  return options[randomIndex];
}
export function drawMove(state: playerState<move>) {
  return decideDraw(state);
  const mostCommonSpecies = getMostCommonSpeciesFromHand(state.hand);
  const choices = [
    state.discard[state.discard.length - 1] ?? [],
    state.opponentDiscard[state.discard.length - 1] ?? [],
  ];
  if (choices[1]?.[0] === mostCommonSpecies) {
    return 2;
  }
  if (choices[0]?.[0] === mostCommonSpecies) {
    return 1;
  }
  if (state.deck) {
    return 0;
  }
  return randomDrawMove(state);
}

function getMostCommonSpeciesFromHand(hand: Hand) {
  let mostCommonSpecies: species = "J";
  let mostCommonSpeciesCount = -Infinity;
  const countBySpecies: Record<species, number> = {
    R: 0,
    M: 0,
    O: 0,
    W: 0,
    J: 0,
    C: 0,
  };

  for (let card of hand) {
    const [species, _] = card;
    (countBySpecies[species] as number) += 1;
    let currentCount = countBySpecies[species] as number;
    if (currentCount > mostCommonSpeciesCount) {
      mostCommonSpecies = species;
      mostCommonSpeciesCount = currentCount;
    }
  }
  return mostCommonSpecies;
}
