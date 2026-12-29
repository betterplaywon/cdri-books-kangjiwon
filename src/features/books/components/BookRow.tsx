import { formatPrice, hasSalePrice } from '../price'
import { BuyButton, DetailToggle, LikeButton } from './BookActions'
import { BookCover } from './BookCover'
import type { BookItemProps } from './BookListItem'

/** 접힌 상태의 책 한 줄 */
export function BookRow({ book, onToggle, isLiked, onToggleLike }: BookItemProps) {
  const { title, authors, thumbnail, url, price, sale_price: salePrice } = book

  return (
    <li className="flex h-25 items-center border-b border-divider pr-4 pl-12">
      <BookCover size="sm" thumbnail={thumbnail} isLiked={isLiked} onToggleLike={onToggleLike} />
      <div className="ml-12 flex min-w-0 flex-1 items-center gap-4">
        <h2 className="truncate text-title3">{title}</h2>
        <p className="max-w-40 shrink-0 truncate text-body2 text-ink-secondary">
          {authors.join(', ')}
        </p>
      </div>
      <p className="mr-14 ml-4 text-title3">
        {formatPrice(hasSalePrice(book) ? salePrice : price)}
      </p>
      <div className="flex gap-2">
        <LikeButton isLiked={isLiked} onClick={onToggleLike} />
        <BuyButton url={url} className="w-[115px]" />
        <DetailToggle isOpen={false} onClick={onToggle} />
      </div>
    </li>
  )
}
