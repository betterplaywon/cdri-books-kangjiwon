import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import chevronIcon from '@/assets/chevron-select.svg'
import closeIcon from '@/assets/close-gray.svg'
import { Button } from '@/shared/ui/Button'
import type { BookSearchTarget } from '../types'

const TARGET_LABELS: Record<BookSearchTarget, string> = {
  title: '제목',
  person: '저자명',
  publisher: '출판사',
}

export interface DetailCondition {
  target: BookSearchTarget
  query: string
}

interface DetailSearchProps {
  /** 지금 적용 중인 상세 검색 조건. 전체 검색 중이면 없다. */
  applied?: DetailCondition
  onSearch: (condition: DetailCondition) => void
}

export function DetailSearch({ applied, onSearch }: DetailSearchProps) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsideClick)
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
  }, [isOpen])

  return (
    <div ref={containerRef} className="relative">
      <Button
        variant="outline"
        size="sm"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        상세검색
      </Button>
      {isOpen && (
        <DetailSearchForm
          initial={applied}
          onClose={() => setIsOpen(false)}
          onSearch={(condition) => {
            setIsOpen(false)
            onSearch(condition)
          }}
        />
      )}
    </div>
  )
}

interface DetailSearchFormProps {
  initial?: DetailCondition
  onClose: () => void
  onSearch: (condition: DetailCondition) => void
}

// 팝업이 열릴 때마다 새로 만들어지므로, 전체 검색 후에는 조건이 초기값으로 돌아간다.
function DetailSearchForm({ initial, onClose, onSearch }: DetailSearchFormProps) {
  const [target, setTarget] = useState<BookSearchTarget>(initial?.target ?? 'title')
  const [query, setQuery] = useState(initial?.query ?? '')
  const [isSelectOpen, setIsSelectOpen] = useState(false)
  const otherTargets = (Object.keys(TARGET_LABELS) as BookSearchTarget[]).filter(
    (item) => item !== target,
  )

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = query.trim()
    if (trimmed) onSearch({ target, query: trimmed })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="absolute top-full left-1/2 z-20 mt-[15px] h-40 w-90 -translate-x-1/2 rounded-lg bg-white px-6 pt-9 shadow-[0_4px_14px_6px_#97979726]"
    >
      <button
        type="button"
        aria-label="닫기"
        onClick={onClose}
        className="absolute top-2 right-2 flex size-5 cursor-pointer items-center justify-center"
      >
        <img src={closeIcon} alt="" />
      </button>
      <div className="flex gap-1">
        <div className="relative w-25 shrink-0">
          <button
            type="button"
            aria-label="검색 조건"
            aria-expanded={isSelectOpen}
            onClick={() => setIsSelectOpen((prev) => !prev)}
            className="flex h-9 w-full cursor-pointer items-center justify-between border-b border-divider pr-2 pl-2 text-body2 font-bold"
          >
            {TARGET_LABELS[target]}
            <img src={chevronIcon} alt="" />
          </button>
          {isSelectOpen && (
            <ul className="absolute top-full left-0 w-full bg-white shadow-[0_0_4px_#00000040]">
              {otherTargets.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    className="h-[30px] w-full cursor-pointer pl-2 text-left text-body2 text-ink-subtle"
                    onClick={() => {
                      setTarget(item)
                      setIsSelectOpen(false)
                    }}
                  >
                    {TARGET_LABELS[item]}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label="상세 검색어"
          placeholder="검색어 입력"
          autoComplete="off"
          className="h-9 min-w-0 flex-1 border-b border-primary px-2.5 text-body2 outline-none placeholder:text-ink-subtle"
        />
      </div>
      <Button type="submit" variant="primary" size="md" className="mt-4 w-full">
        검색하기
      </Button>
    </form>
  )
}
