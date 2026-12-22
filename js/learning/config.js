// Startwerte für den Praxistest. Gespeicherte Fälligkeiten gelten bis zur nächsten Bewertung.
export const rules = {
  sizes: [3,5,10,15,20], defaultSize: 5, practiceShare: 0.6,
  points: {again:0, partial:0.5, known:1},
  newShares: [[0.8,0.6],[0.5,0.4],[0,0.2]],
  days: [1,3,7,14,30,60],
  partialDelay: 2, shortUnitRounds: 2,
  difficultAfter: 3, pauseAfter: 3, difficultShare: 0.2,
  examFactors: [[1,0],[3,0.35],[7,0.6],[14,0.8]],
  targetLead: 3, latestLead: 2,
  secondsPerCard: 30, sessionSeconds: 600, dailySeconds: 1800,
  inactivitySeconds: 120, sampleSize: 30, maxRepeatShare: 0.5, milestones: [10,25,50], quietRounds: 2
};
