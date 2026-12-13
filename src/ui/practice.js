import { state, commit } from '../core/store.js';
import {
  applyAnswer, applyHangman, dailyCount, dayKey, levelInfo, DAILY_GOAL, XP,
} from '../core/progress.js';
import { newlyEarned } from '../core/achievements.js';
import { animate, celebrate, floatText, toast } from './effects.js';
import { icon } from './icons.js';
import { tr, loc } from '../i18n.js';

// Aciertos seguidos en la sesión actual (no se guarda)
let combo = 0;

export function recordAnswer({ ok, tenseId, topicId, key, card, xp = XP.correct }) {
  const now = Date.now();
  const before = snapshot(now);
  commit(applyAnswer(state, { tenseId, topicId, key, ok, now, xp }));
  combo = ok ? combo + 1 : 0;
  reward({ ok, card, gained: ok ? xp : 0, before, now });
}

export function recordHangmanResult(won, card) {
  const now = Date.now();
  const before = snapshot(now);
  commit(applyHangman(state, won, now));
  reward({ ok: won, card, gained: won ? XP.hangmanWin : 0, before, now });
}

// Registra los trofeos recién cumplidos y devuelve el primero para avisar
function unlockTrophies(now) {
  const earned = newlyEarned(state, now);
  if (!earned.length) return null;
  commit({ ...state, trophies: { ...state.trophies, ...Object.fromEntries(earned.map(a => [a.id, now])) } });
  return { es: earned[0].es, en: earned[0].en };
}

const snapshot = now => ({
  daily: dailyCount(state, dayKey(new Date(now))),
  rank: levelInfo(state.xp).level,
});

function reward({ ok, card, gained, before, now }) {
  animate(card, ok ? 'pop' : 'shake');
  if (gained) floatText(card, `+${gained} XP`);

  const trophy = unlockTrophies(now);
  const after = snapshot(now);
  if (trophy) {
    celebrate();
    toast(tr('trophy_toast', { name: loc(trophy) }));
  } else if (after.rank > before.rank) {
    celebrate();
    toast(tr('rank_up', { n: after.rank }));
  } else if (before.daily < DAILY_GOAL && after.daily >= DAILY_GOAL) {
    celebrate();
    toast(tr('goal_done'));
  } else if (ok && combo > 0 && combo % 5 === 0) {
    celebrate();
    toast(tr('combo_toast', { n: combo }));
  }
}

export const comboBadge = () =>
  `<span class="combo ${combo >= 2 ? 'on' : ''}" data-combo>${combo >= 2 ? `${icon('Zap', 14)} ×${combo}` : ''}</span>`;

export function refreshCombo(root) {
  const el = root.querySelector('[data-combo]');
  if (el) el.outerHTML = comboBadge();
}
