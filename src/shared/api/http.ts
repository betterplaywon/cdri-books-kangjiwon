export class HttpError extends Error {
  readonly status: number

  constructor(status: number) {
    super(`요청에 실패했습니다. (${status})`)
    this.name = 'HttpError'
    this.status = status
  }
}

export async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal })

  if (!response.ok) throw new HttpError(response.status)

  return (await response.json()) as T
}
