import type { Metadata } from 'next'
import HomeAccessoriesPage from '../../../products/home-accessories/HomeAccessoriesPage'

// same as the english page, grab fresh data every visit
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: { absolute: 'Phụ kiện trang trí | Atelier Pascale' },
  description: 'Những món đồ nhỏ mang thêm màu sắc và cá tính cho không gian sống.',
  alternates: {
    languages: { en: '/products/home-accessories/', vi: '/vi/products/home-accessories/' },
  },
  openGraph: {
    title: 'Phụ kiện trang trí | Atelier Pascale',
    description: 'Những món đồ nhỏ mang thêm màu sắc và cá tính cho không gian sống.',
    locale: 'vi_VN',
  },
}

export default function Page() {
  return <HomeAccessoriesPage language="vi" />
}
