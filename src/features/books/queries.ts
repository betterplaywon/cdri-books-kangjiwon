import { keepPreviousData, queryOptions, skipToken } from '@tanstack/react-query'
import { PAGE_SIZE, searchBooks } from './api'
import type { BookSearchCondition, BookSearchResponse } from './types'

/** 카카오 API가 허용하는 마지막 페이지 */
const MAX_PAGE = 50

export function getTotalPages({ meta }: BookSearchResponse) {
  // total_count가 아니라 실제로 조회할 수 있는 건수(pageable_count)를 기준으로 한다.
  return Math.min(Math.ceil(meta.pageable_count / PAGE_SIZE), MAX_PAGE)
}

// 키 구조를 한곳에서 관리한다. 상위 키(all)로 책 관련 쿼리를 한 번에 무효화할 수 있다.
const bookKeys = {
  all: ['books'] as const,
  search: (condition: BookSearchCondition, page: number) =>
    [...bookKeys.all, 'search', condition, page] as const,
}

export function bookSearchOptions(condition: BookSearchCondition, page: number) {
  return queryOptions({
    queryKey: bookKeys.search(condition, page),
    // 검색어가 비어 있으면 요청하지 않는다.
    queryFn: condition.query.trim()
      ? ({ signal }) => searchBooks(condition, page, signal)
      : skipToken,
    // 다음 페이지를 받는 동안 이전 목록을 유지해 화면 깜빡임을 줄인다.
    placeholderData: keepPreviousData,
  })
}
