import { mkdirSync, writeFileSync } from 'fs';
// Revised: a tiny holiday anyone can celebrate today, needing only one pocket.
const line = "Pocket Treasure Day: empty one pocket, keep the strangest thing you find, and give it a tiny place of honor until bedtime.";
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', line);
