import chevronIcon from '@/assets/chevron-down.svg'
import likeFillButtonIcon from '@/assets/like-fill-button.svg'
import likeLineButtonIcon from '@/assets/like-line-button.svg'
import { Button, ButtonLink } from '@/shared/ui/Button'

export function LikeButton({ isLiked, onClick }: { isLiked: boolean; onClick: () => void }) {
  return (
    <Button
      variant="secondary"
      size="lg"
      className="w-12 shrink-0"
      aria-label="찜하기"
      aria-pressed={isLiked}
      onClick={onClick}
    >
      <img src={isLiked ? likeFillButtonIcon : likeLineButtonIcon} alt="" />
    </Button>
  )
}

export function BuyButton({ url, className }: { url: string; className: string }) {
  return (
    <ButtonLink
      variant="primary"
      size="lg"
      className={className}
      href={url}
      target="_blank"
      rel="noreferrer"
    >
      구매하기
    </ButtonLink>
  )
}

export function DetailToggle({ isOpen, onClick }: { isOpen: boolean; onClick: () => void }) {
  return (
    <Button
      variant="secondary"
      size="lg"
      className="w-[115px] gap-[5px]"
      aria-expanded={isOpen}
      onClick={onClick}
    >
      상세보기
      <img src={chevronIcon} alt="" className={isOpen ? 'rotate-180' : ''} />
    </Button>
  )
}
