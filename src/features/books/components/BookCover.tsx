import likeFillLargeIcon from '@/assets/like-fill-large.svg'
import likeFillIcon from '@/assets/like-fill.svg'
import likeLineLargeIcon from '@/assets/like-line-large.svg'
import likeLineIcon from '@/assets/like-line.svg'

// 접힌 행(sm)과 상세(lg)의 하트는 피그마에서 크기, 모양, 색이 다르다.
const SIZES = {
  sm: {
    box: 'h-17 w-12',
    heart: 'top-0 right-0 size-4',
    liked: likeFillIcon,
    unliked: likeLineIcon,
  },
  lg: {
    box: 'mt-6 mb-10 h-70 w-[210px]',
    heart: 'top-2 right-2 size-6',
    liked: likeFillLargeIcon,
    unliked: likeLineLargeIcon,
  },
}

interface BookCoverProps {
  size: keyof typeof SIZES
  thumbnail: string
  isLiked: boolean
  onToggleLike: () => void
}

export function BookCover({ size, thumbnail, isLiked, onToggleLike }: BookCoverProps) {
  const { box, heart, liked, unliked } = SIZES[size]

  return (
    <div className={`relative shrink-0 ${box}`}>
      {thumbnail ? (
        <img src={thumbnail} alt="" className="size-full object-cover" />
      ) : (
        <div className="size-full bg-light-gray" />
      )}
      <button
        type="button"
        aria-label="찜하기"
        aria-pressed={isLiked}
        onClick={onToggleLike}
        className={`absolute cursor-pointer ${heart}`}
      >
        <img src={isLiked ? liked : unliked} alt="" className="size-full" />
      </button>
    </div>
  )
}
