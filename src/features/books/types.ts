/** https://developers.kakao.com/docs/latest/ko/daum-search/dev-guide#search-book */
export interface Book {
  title: string
  contents: string
  /** 다음 책 상세 페이지 (구매하기 버튼의 이동 대상) */
  url: string
  /** ISBN10, ISBN13 중 하나 이상. 둘 다 있으면 공백으로 구분된다. */
  isbn: string
  /** ISO 8601 */
  datetime: string
  authors: string[]
  publisher: string
  translators: string[]
  price: number
  sale_price: number
  thumbnail: string
  status: string
}

export interface BookSearchResponse {
  meta: {
    total_count: number
    pageable_count: number
    is_end: boolean
  }
  documents: Book[]
}

/** 상세 검색 조건: 제목 | 저자명 | 출판사 */
export type BookSearchTarget = 'title' | 'person' | 'publisher'

export interface BookSearchCondition {
  query: string
  /** 없으면 전체 검색, 있으면 상세 검색 */
  target?: BookSearchTarget
}
