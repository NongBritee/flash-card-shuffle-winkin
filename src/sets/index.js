/* Registry of vocabulary sets. To add a set: create src/sets/<id>.js, import it here,
   put its images in public/sets/<id>/cards/ (node design/render.js <id>) and optional voices in public/sets/<id>/audio/. */
import weather from './weather.js';
import days from './days.js';
import things from './things.js';
import home from './home.js';
import animals from './animals.js';
import farm from './farm.js';

// fill defaults: overlay colour = c2, letter colours = set palette
const normalize = set => ({
  ...set,
  words: set.words.map(w => ({ ...w, bg: w.bg || w.c2, letters: w.letters || set.palette })),
});

export const SETS = [weather, days, things, home, animals, farm].map(normalize).sort((a, b) => a.no - b.no);
export const getSet = id => SETS.find(s => s.id === id);

// Only the first FREE_SETS sets can be played; the rest are shown but locked (popup "not available yet"). ?allow=all unlocks everything.
// All 6 sets are open now — lower this number to lock the later sets again (e.g. when selling extra sets).
export const FREE_SETS = 6;
export const allowAll = () => new URLSearchParams(location.search).get('allow') === 'all';
export const isUnlocked = set => allowAll() || set.no <= FREE_SETS;
