import type { Book } from '../types'
import { BookDetail } from './BookDetail'
import { BookRow } from './BookRow'

export interface BookItemProps {
  book: Book
  onToggle: () => void
  isLiked: boolean
  onToggleLike: () => void
}

export function BookListItem({ isOpen, ...props }: BookItemProps & { isOpen: boolean }) {
  return isOpen ? <BookDetail {...props} /> : <BookRow {...props} />
}
