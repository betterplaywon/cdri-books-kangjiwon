import { useState } from 'react'
import { PAGE_SIZE } from '@/features/books/api'
import { BookList } from '@/features/books/components/BookList'
import { useFavorites } from '@/features/books/useFavorites'
import { NoData } from '@/shared/ui/NoData'
import { Pagination } from '@/shared/ui/Pagination'
import { ResultCount } from '@/shared/ui/ResultCount'

export function FavoritesPage() {
  const { favorites, isFavorite, toggleFavorite } = useFavorites()
  const [page, setPage] = useState(1)
  const totalPages = Math.ceil(favorites.length / PAGE_SIZE)
  // 마지막 페이지의 책을 모두 해제하면 앞 페이지를 보여준다.
  const currentPage = Math.min(page, Math.max(totalPages, 1))
  const books = favorites.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  return (
    <>
      <h1 className="text-title2 text-ink-title">내가 찜한 책</h1>
      <div className="mt-5">
        <ResultCount label="찜한 책" count={favorites.length} />
      </div>
      {books.length === 0 ? (
        <div className="mt-[117px]">
          <NoData message="찜한 책이 없습니다." />
        </div>
      ) : (
        <div className="mt-9">
          <BookList
            key={currentPage}
            books={books}
            isLiked={isFavorite}
            onToggleLike={toggleFavorite}
          />
        </div>
      )}
      <Pagination page={currentPage} totalPages={totalPages} onChange={setPage} />
    </>
  )
}
