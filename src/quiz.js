export function getTotal(player) {
  return Number(player.r1 ?? 0) + Number(player.r2 ?? 0);
}

export function hasPassed(player) {
  return getTotal(player) >= 20;
}

export function medal(total) {
  if (total >= 35) return 'goud';
  if (total >= 30) return 'zilver';
  if (total >= 25) return 'brons';
  return '';
}

export function winner(players) {
  if (players.length === 0) return null;
  return players.reduce((best, player) => {
    const total = getTotal(player);
    const bestTotal = getTotal(best);
    if (total > bestTotal) return player;
    if (total === bestTotal && Number(player.r2 ?? 0) > Number(best.r2 ?? 0)) return player;
    return best;
  });
}

export function average(players) {
  if (players.length === 0) return 0;
  return players.reduce((sum, player) => sum + getTotal(player), 0) / players.length;
}

