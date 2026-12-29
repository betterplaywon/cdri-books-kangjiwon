import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { BookList } from '@/features/books/components/BookList'
import { DetailSearch } from '@/features/books/components/DetailSearch'
import { SearchBox } from '@/features/books/components/SearchBox'
import { bookSearchOptions, getTotalPages } from '@/features/books/queries'
import type { BookSearchCondition } from '@/features/books/types'
import { useFavorites } from '@/features/books/useFavorites'
import { NoData } from '@/shared/ui/NoData'
import { Pagination } from '@/shared/ui/Pagination'
import { ResultCount } from '@/shared/ui/ResultCount'

export function SearchPage() {
  // 값을 바꾸면 SearchBox가 새로 만들어져 입력값이 비워진다.
  const [searchBoxKey, setSearchBoxKey] = useState(0)
  // 적용된 검색 조건. target이 있으면 상세 검색이다.
  const [{ query, target, page }, setSearch] = useState<BookSearchCondition & { page: number }>({
    query: '',
    page: 1,
  })
  const { data, error, isLoading, isPlaceholderData } = useQuery(
    bookSearchOptions({ query, target }, page),
  )
  const books = data?.documents ?? []
  const { isFavorite, toggleFavorite } = useFavorites()

  return (
    <>
      <h1 className="text-title2 text-ink-title">도서 검색</h1>
      <div className="mt-[29px] flex items-center gap-4">
        <SearchBox key={searchBoxKey} onSearch={(value) => setSearch({ query: value, page: 1 })} />
        <DetailSearch
          applied={target && { target, query }}
          onSearch={(condition) => {
            // 전체 검색과 상세 검색은 동시에 진행하지 않는다.
            setSearchBoxKey((prev) => prev + 1)
            setSearch({ ...condition, page: 1 })
          }}
        />
      </div>
      <div className="mt-6">
        <ResultCount label="도서 검색 결과" count={data?.meta.total_count ?? 0} />
      </div>
      {isLoading && <p className="mt-9">불러오는 중…</p>}
      {error && (
        <p role="alert" className="mt-9">
          {error.message}
        </p>
      )}
      {!isLoading && !error && books.length === 0 && (
        <div className="mt-30">
          <NoData message="검색된 결과가 없습니다." />
        </div>
      )}
      {books.length > 0 && (
        <div className="mt-9">
          {/* key가 바뀌면 펼침 상태가 초기화된다. */}
          <BookList
            key={`${target}-${query}-${page}`}
            books={books}
            isLiked={isFavorite}
            onToggleLike={toggleFavorite}
          />
        </div>
      )}
      {data && (
        <Pagination
          page={page}
          totalPages={getTotalPages(data)}
          disabled={isPlaceholderData}
          onChange={(nextPage) => setSearch({ query, target, page: nextPage })}
        />
      )}
    </>
  )
}
