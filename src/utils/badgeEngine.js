/**
 * Badge configuration and checking engine.
 */

export const BADGES = [
  {
    id: 'division_discoverer',
    label: '🏅 Division Discoverer',
    description: 'Complete Wonder & Story phases',
    icon: '🔍',
    condition: (s) => s.phaseComplete.wonder && s.phaseComplete.story,
  },
  {
    id: 'grouping_guru',
    label: '🥈 Grouping Guru',
    description: 'Complete all 3 simulation stations',
    icon: '🤖',
    condition: (s) => s.simStationsComplete && s.simStationsComplete.every(Boolean),
  },
  {
    id: 'remainder_master',
    label: '🥇 Remainder Master',
    description: 'Score 80%+ on Practice phase',
    icon: '👑',
    condition: (s) => {
      const totalCorrect = s.worldScores.reduce((sum, ws) => sum + (ws || 0), 0);
      return totalCorrect >= 80;
    },
  },
  {
    id: 'perfect_split',
    label: '💎 Perfect Split',
    description: 'Score 10/10 in any world',
    icon: '💎',
    condition: (s) => s.worldScores.some(ws => ws === 10),
  },
  {
    id: 'streak_legend',
    label: '🔥 Streak Legend',
    description: 'Achieve a 10-answer streak',
    icon: '🔥',
    condition: (s) => s.maxStreak >= 10,
  },
  {
    id: 'full_journey',
    label: '🌟 Full Journey',
    description: 'Complete all 5 phases',
    icon: '🌟',
    condition: (s) => s.phaseComplete.wonder && s.phaseComplete.story && s.phaseComplete.simulate && s.phaseComplete.play && s.phaseComplete.reflect,
  },
];

/**
 * Checks for any new badges earned in the current state and returns their IDs.
 * @param {Object} state - current game state
 */
export function checkNewBadges(state) {
  const currentBadges = state.badges || [];
  return BADGES
    .filter(b => !currentBadges.includes(b.id) && b.condition(state))
    .map(b => b.id);
}
