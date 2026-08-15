/**
 * mockClient simulates the latency and shape of real network calls so that
 * swapping this layer for real `fetch()` calls against the FastAPI backend
 * later requires no changes to calling components.
 */
export function mockRequest<T>(data: T, delayMs = 700): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), delayMs);
  });
}

// Central place to switch from mock to real backend later:
// export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";
