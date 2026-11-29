/**
 * The "no guessing" guarantee. Every shipped puzzle must be finished by the
 * human-style solver using only named techniques. Because those techniques are
 * sound, reaching a full grid also proves the solution is the only one.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { chunkFileName } from '../engine/daily';
import { prepareDrill, type Drill } from '../engine/drill';
import { formatGrid, parseGrid } from '../engine/grid';
import { hardestTechnique, solveHuman } from '../engine/human';
import { CHUNK_COUNT, CHUNK_SIZE, DIFFICULTIES, TECHNIQUE_LEVEL, TECHNIQUE_ORDER, puzzleId, type Puzzle } from '../engine/types';

export interface VerifyReport {
  checked: number;
  problems: string[];
}

export function verifyLibrary(publicDir: string): VerifyReport {
  const problems: string[] = [];
  let checked = 0;
  for (const difficulty of DIFFICULTIES) {
    for (let chunk = 0; chunk < CHUNK_COUNT; chunk++) {
      const file = join(publicDir, 'puzzles', difficulty, chunkFileName(chunk));
      if (!existsSync(file)) {
        problems.push(`missing ${difficulty}/${chunkFileName(chunk)}`);
        continue;
      }
      const list = JSON.parse(readFileSync(file, 'utf8')) as Puzzle[];
      list.forEach((p, i) => {
        checked++;
        if (p.id !== puzzleId(difficulty, chunk * CHUNK_SIZE + i)) problems.push(`${p.id}: unexpected id`);
        const result = solveHuman(parseGrid(p.givens));
        if (!result.solved) return void problems.push(`${p.id}: needs trial and error`);
        if (formatGrid(result.state.cells) !== p.solution) problems.push(`${p.id}: logic result differs from stored solution`);
        const hardest = hardestTechnique(result.steps);
        if (hardest !== p.hardest) problems.push(`${p.id}: tagged ${p.hardest} but needs ${hardest}`);
        if (hardest && TECHNIQUE_LEVEL[hardest] !== difficulty) problems.push(`${p.id}: ${hardest} does not belong in ${difficulty}`);
      });
    }
  }
  return { checked, problems };
}

/** Every shipped drill must reproduce a real step of its technique and never remove a true digit. */
export function verifyDrills(publicDir: string): VerifyReport {
  const problems: string[] = [];
  let checked = 0;
  for (const technique of TECHNIQUE_ORDER) {
    const file = join(publicDir, 'drills', `${technique}.json`);
    if (!existsSync(file)) {
      problems.push(`missing drills/${technique}.json`);
      continue;
    }
    const drills = JSON.parse(readFileSync(file, 'utf8')) as Drill[];
    if (drills.length < 60) problems.push(`${technique}: only ${drills.length} drills`);
    drills.forEach((drill, i) => {
      checked++;
      const name = `${technique}#${i}`;
      const prepared = prepareDrill(drill, technique);
      if (!prepared) return void problems.push(`${name}: technique does not apply`);
      if (prepared.step.technique !== technique) problems.push(`${name}: step is ${prepared.step.technique}`);
      for (const code of drill.e) {
        const cell = Math.floor(code / 10);
        if (prepared.solution[cell] === code % 10) problems.push(`${name}: earlier elimination removed a true digit`);
      }
      for (const e of prepared.step.eliminations) if (prepared.solution[e.cell] === e.digit) problems.push(`${name}: step removes a true digit`);
      for (const p of prepared.step.placements) if (prepared.solution[p.cell] !== p.digit) problems.push(`${name}: placement contradicts the solution`);
      if (prepared.singles) {
        if (prepared.singles.size === 0) problems.push(`${name}: no single found`);
        for (const [cell, digit] of prepared.singles) if (prepared.solution[cell] !== digit) problems.push(`${name}: wrong single`);
      } else if (!prepared.eliminations || prepared.eliminations.size === 0) problems.push(`${name}: no eliminations`);
    });
  }
  return { checked, problems };
}
