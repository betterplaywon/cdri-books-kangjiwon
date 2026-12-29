import { useState } from 'react'
import type { Book } from '../types'
import { BookListItem } from './BookListItem'

interface BookListProps {
  books: Book[]
  isLiked: (book: Book) => boolean
  onToggleLike: (book: Book) => void
}

export function BookList({ books, isLiked, onToggleLike }: BookListProps) {
  // 펼친 책은 한 번에 하나만 유지한다.
  const [openUrl, setOpenUrl] = useState<string | null>(null)

  return (
    <ul>
      {books.map((book) => (
        <BookListItem
          key={book.url}
          book={book}
          isOpen={book.url === openUrl}
          isLiked={isLiked(book)}
          onToggleLike={() => onToggleLike(book)}
          onToggle={() => setOpenUrl((prev) => (prev === book.url ? null : book.url))}
        />
      ))}
    </ul>
  )
}
