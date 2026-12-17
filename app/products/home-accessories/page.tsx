import type { Metadata } from 'next'
import HomeAccessoriesPage from './HomeAccessoriesPage'

// fetch fresh from the db on every visit, so new products show up straight away
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Home Accessories',
  description: 'Small pieces that bring colour and character into the home.',
  alternates: {
    languages: { en: '/products/home-accessories/', vi: '/vi/products/home-accessories/' },
  },
}

export default function Page() {
  return <HomeAccessoriesPage language="en" />
}
