import type { CompleteRequest, CompleteResponse, ErrorResponse, InitResponse, PlayMode, PuzzleResponse } from '../shared/api';

export class ApiError extends Error {}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(path, init);
  } catch {
    throw new ApiError('Could not reach Reddit. Check your connection and try again.');
  }
  if (!res.ok) {
    let message = 'Something went wrong. Please try again.';
    try {
      message = ((await res.json()) as ErrorResponse).message || message;
    } catch {
      /* keep the generic message */
    }
    throw new ApiError(message);
  }
  return (await res.json()) as T;
}

export const getInit = () => request<InitResponse>('/api/init');
export const getPuzzle = (mode: PlayMode) => request<PuzzleResponse>(`/api/puzzle?mode=${encodeURIComponent(mode)}`);
export const postComplete = (body: CompleteRequest) =>
  request<CompleteResponse>('/api/complete', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
