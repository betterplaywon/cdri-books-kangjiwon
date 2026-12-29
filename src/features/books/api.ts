import { getJson } from '@/shared/api/http'
import type { BookSearchCondition, BookSearchResponse } from './types'

export const PAGE_SIZE = 10

export function searchBooks(
  { query, target }: BookSearchCondition,
  page: number,
  signal?: AbortSignal,
) {
  const params = new URLSearchParams({ query, page: String(page), size: String(PAGE_SIZE) })
  if (target) params.set('target', target)

  return getJson<BookSearchResponse>(`/api/kakao/v3/search/book?${params}`, signal)
}
