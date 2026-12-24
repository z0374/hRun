import { COLLECTIBLES } from '../data/collectibles.js';
import { pickRandom } from '../utils/random.js';

export function createCollectible(viewportWidth, groundY) {
  const item = pickRandom(COLLECTIBLES);
  const floatOffset = Math.random() < 0.5 ? 48 : 112;
  return {
    ...item,
    x: viewportWidth + 70,
    baseY: groundY - floatOffset,
    y: groundY - floatOffset,
    w: 30,
    h: 30,
    phase: Math.random() * Math.PI * 2,
    collected: false,
  };
}
