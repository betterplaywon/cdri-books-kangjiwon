import { formatPrice, hasSalePrice } from '../price'
import { BuyButton, DetailToggle, LikeButton } from './BookActions'
import { BookCover } from './BookCover'
import type { BookItemProps } from './BookListItem'

/** 펼친 상태의 책 상세 */
export function BookDetail({ book, onToggle, isLiked, onToggleLike }: BookItemProps) {
  const { title, authors, thumbnail, contents, url, price, sale_price: salePrice } = book
  const isDiscounted = hasSalePrice(book)

  return (
    <li className="flex min-h-86 border-b border-divider pr-4 pl-[54px]">
      <BookCover size="lg" thumbnail={thumbnail} isLiked={isLiked} onToggleLike={onToggleLike} />
      <div className="mt-11 mb-6 ml-8 w-90">
        <div className="flex flex-wrap items-center gap-x-4">
          <h2 className="text-title3">{title}</h2>
          <p className="text-body2 text-ink-subtle">{authors.join(', ')}</p>
        </div>
        <h3 className="mt-4 text-body2 font-bold">책 소개</h3>
        <p className="mt-3 text-small leading-4 whitespace-pre-line">{contents}</p>
      </div>
      <div className="ml-auto flex w-60 flex-col items-end pt-[26px] pb-10">
        <DetailToggle isOpen onClick={onToggle} />
        <dl className="mt-auto mb-7 grid grid-cols-[auto_auto] items-center justify-items-end gap-x-2 gap-y-2 pr-1">
          <dt className="text-small text-ink-subtle">원가</dt>
          <dd className={`text-title3 ${isDiscounted ? 'font-[350] line-through' : ''}`}>
            {formatPrice(price)}
          </dd>
          {isDiscounted && (
            <>
              <dt className="text-small text-ink-subtle">할인가</dt>
              <dd className="text-title3">{formatPrice(salePrice)}</dd>
            </>
          )}
        </dl>
        <div className="flex w-full gap-2">
          <LikeButton isLiked={isLiked} onClick={onToggleLike} />
          <BuyButton url={url} className="flex-1" />
        </div>
      </div>
    </li>
  )
}
