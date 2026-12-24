import { GROUND_OBSTACLES, AIR_OBSTACLES } from '../data/obstacles.js';
import { pickRandom } from '../utils/random.js';

export function createObstacle(segment, viewportWidth, groundY) {
  const airChance = segment === 'FIM' ? 0.45 : segment === 'MEIO' ? 0.26 : 0.08;
  const isAir = Math.random() < airChance;
  const pool = isAir
    ? AIR_OBSTACLES.filter((o) => o.segments.includes(segment))
    : GROUND_OBSTACLES.filter((o) => o.segments.includes(segment));
  const template = pickRandom(pool.length ? pool : GROUND_OBSTACLES);

  const y = isAir
    ? groundY - template.clearance - template.h
    : groundY - template.h;

  return {
    ...template,
    isAir,
    x: viewportWidth + 60,
    y,
    hit: false,
    passed: false,
  };
}
