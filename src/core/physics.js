export const PHYSICS = {
  gravity: 2250,
  jumpVelocity: -760,
  doubleJumpVelocity: -670,
  slideDuration: 0.62,
  groundRatio: 0.80,
};

export function getGroundY(viewportHeight) {
  return Math.round(viewportHeight * PHYSICS.groundRatio);
}
