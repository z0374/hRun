import { rectsOverlap } from '../utils/math.js';

export function checkObstacleCollisions(player, obstacles, callbacks) {
  if (player.invulnTimer > 0) return;
  const pBox = player.getHitbox();
  for (const obs of obstacles) {
    if (obs.hit) continue;
    const oBox = { x: obs.x + 4, y: obs.y + 4, w: obs.w - 8, h: obs.h - 6 };
    if (rectsOverlap(pBox, oBox)) {
      obs.hit = true;
      callbacks.onObstacleHit?.(obs);
      break;
    }
  }
}

export function checkCollectibleCollisions(player, collectibles, callbacks) {
  const pBox = player.getHitbox();
  for (const item of collectibles) {
    if (item.collected) continue;
    const iBox = { x: item.x, y: item.y, w: item.w, h: item.h };
    if (rectsOverlap(pBox, iBox)) {
      item.collected = true;
      callbacks.onCollect?.(item);
    }
  }
}
