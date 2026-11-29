import { parentPort } from 'node:worker_threads';
import { generatePuzzleOfDifficulty } from '../src/engine/generator';
import { createRng } from '../src/engine/rng';
import type { Difficulty, TechniqueId } from '../src/engine/types';

export interface ShardTask {
  difficulty: Difficulty;
  shard: number;
  count: number;
}

export interface ShardResult {
  difficulty: Difficulty;
  shard: number;
  puzzles: Array<{ givens: string; solution: string; hardest: TechniqueId | null }>;
  ms: number;
}

parentPort?.on('message', (task: ShardTask) => {
  const started = Date.now();
  const rng = createRng(`sudoku-haven:${task.difficulty}:${task.shard}`);
  const seen = new Set<string>();
  const puzzles: ShardResult['puzzles'] = [];
  while (puzzles.length < task.count) {
    const p = generatePuzzleOfDifficulty(rng, task.difficulty);
    if (seen.has(p.givens)) continue;
    seen.add(p.givens);
    puzzles.push({ givens: p.givens, solution: p.solution, hardest: p.hardest });
  }
  const result: ShardResult = { difficulty: task.difficulty, shard: task.shard, puzzles, ms: Date.now() - started };
  parentPort?.postMessage(result);
});
