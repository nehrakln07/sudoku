import { PEERS, sees } from '../grid';
import { candidateDigits, popcount, type HumanState, type Placement, type Step } from '../state';

/** XY-wing: pivot {x,y} with pincers {x,z} and {y,z}; z leaves every cell seeing both pincers. */
export function findXYWing(state: HumanState): Step | null {
  for (let pivot = 0; pivot < 81; pivot++) {
    if (state.cells[pivot] !== 0 || popcount(state.cand[pivot]) !== 2) continue;
    const [x, y] = candidateDigits(state.cand[pivot]);
    const bivalue = PEERS[pivot].filter((c) => state.cells[c] === 0 && popcount(state.cand[c]) === 2);
    for (const first of bivalue) {
      const fm = state.cand[first];
      if (!(fm & (1 << x)) || fm & (1 << y)) continue;
      const z = candidateDigits(fm & ~(1 << x))[0];
      const wanted = (1 << y) | (1 << z);
      for (const second of bivalue) {
        if (second === first || state.cand[second] !== wanted) continue;
        const eliminations: Placement[] = [];
        for (let c = 0; c < 81; c++) {
          if (c === pivot || c === first || c === second) continue;
          if (state.cells[c] === 0 && state.cand[c] & (1 << z) && sees(c, first) && sees(c, second)) {
            eliminations.push({ cell: c, digit: z });
          }
        }
        if (eliminations.length > 0) {
          return {
            technique: 'xy-wing',
            placements: [],
            eliminations,
            cells: [pivot, first, second],
            digits: [x, y, z],
          };
        }
      }
    }
  }
  return null;
}
