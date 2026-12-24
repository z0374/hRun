export function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function chance(prob) {
  return Math.random() < prob;
}
