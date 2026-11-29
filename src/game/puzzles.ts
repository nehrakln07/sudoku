import { chunkFileName } from '../engine/daily';
import { CHUNK_COUNT, CHUNK_SIZE, type Difficulty, type Puzzle } from '../engine/types';

const chunks = new Map<string, Promise<Puzzle[]>>();

/** Downloads one 100-puzzle chunk (cached for the page's lifetime). */
export function loadChunk(difficulty: Difficulty, chunk: number): Promise<Puzzle[]> {
  const url = `/puzzles/${difficulty}/${chunkFileName(chunk)}`;
  let promise = chunks.get(url);
  if (!promise) {
    promise = fetch(url).then((res) => {
      if (!res.ok) throw new Error(`Failed to load ${url}`);
      return res.json() as Promise<Puzzle[]>;
    });
    promise.catch(() => chunks.delete(url));
    chunks.set(url, promise);
  }
  return promise;
}

export async function loadPuzzleAt(difficulty: Difficulty, chunk: number, offset: number): Promise<Puzzle> {
  const list = await loadChunk(difficulty, chunk);
  const puzzle = list[offset];
  if (!puzzle) throw new Error('Puzzle not found');
  return puzzle;
}

const nextChunk = new Map<Difficulty, number>();

function chooseChunk(difficulty: Difficulty): number {
  let n = nextChunk.get(difficulty);
  if (n === undefined) n = Math.floor(Math.random() * CHUNK_COUNT);
  nextChunk.delete(difficulty);
  return n;
}

/** Picks a random puzzle, skipping the given ids when another one is available. */
export async function loadRandomPuzzle(difficulty: Difficulty, exclude: ReadonlySet<string>): Promise<Puzzle> {
  const list = await loadChunk(difficulty, chooseChunk(difficulty));
  const fresh = list.filter((p) => !exclude.has(p.id));
  const pool = fresh.length > 0 ? fresh : list;
  const picked = pool[Math.floor(Math.random() * pool.length)];
  prefetchNext(difficulty);
  return picked;
}

/** Quietly downloads the chunk the next "new puzzle" will use, so it works offline too. */
export function prefetchNext(difficulty: Difficulty): void {
  const n = Math.floor(Math.random() * CHUNK_COUNT);
  nextChunk.set(difficulty, n);
  loadChunk(difficulty, n).catch(() => nextChunk.delete(difficulty));
}

export { CHUNK_SIZE };
