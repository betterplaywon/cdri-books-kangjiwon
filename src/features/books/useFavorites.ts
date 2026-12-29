import { useEffect, useState } from 'react'
import type { Book } from './types'

const STORAGE_KEY = 'certicos-books:favorites'

function loadFavorites(): Book[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    if (!Array.isArray(value)) return []
    return value.filter(
      (item): item is Book => typeof item?.url === 'string' && Array.isArray(item.authors),
    )
  } catch {
    return []
  }
}

export function useFavorites() {
  // 찜한 시점의 책 데이터를 그대로 저장한다. 이후 API 결과가 바뀌어도 갱신하지 않는다.
  const [favorites, setFavorites] = useState(loadFavorites)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
    } catch {
      // 저장에 실패해도 화면은 계속 사용할 수 있어야 한다.
    }
  }, [favorites])

  const isFavorite = (book: Book) => favorites.some((item) => item.url === book.url)

  const toggleFavorite = (book: Book) =>
    setFavorites((prev) =>
      prev.some((item) => item.url === book.url)
        ? prev.filter((item) => item.url !== book.url)
        : [book, ...prev],
    )

  return { favorites, isFavorite, toggleFavorite }
}
