export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly url: string,
  ) {
    super(`API error ${status}: ${url}`)
    this.name = 'ApiError'
  }
}

const RETRY_DELAYS_MS = [1000, 2000, 4000]

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function apiFetch<T>(
  url: string,
  init?: RequestInit,
): Promise<T> {
  let lastError: Error = new Error('Request failed')

  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
    const res = await fetch(url, init)

    if (res.status === 429 || res.status >= 500) {
      lastError = new ApiError(res.status, url)
      if (attempt < RETRY_DELAYS_MS.length) {
        await sleep(RETRY_DELAYS_MS[attempt])
        continue
      }
      throw lastError
    }

    if (!res.ok) {
      throw new ApiError(res.status, url)
    }

    return res.json() as Promise<T>
  }

  throw lastError
}
