import type { Book } from './types'

export const formatPrice = (price: number) => `${price.toLocaleString()}원`

/** 할인가가 없으면 API가 -1을 내려준다. */
export const hasSalePrice = ({ price, sale_price: salePrice }: Book) =>
  salePrice > 0 && salePrice < price
