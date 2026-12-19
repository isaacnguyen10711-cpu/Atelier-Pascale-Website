import type { Metadata } from 'next'
import CategoryHero from '@/components/products/CategoryHero'
import EnquiryLink from '@/components/products/EnquiryLink'
import NewestProducts from '@/components/products/NewestProducts'

// fetch fresh from the db on every visit, so new products show up straight away
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'New Arrivals',
  description: 'Recent finds, picked for their texture and proportions and for how they make a room feel.',
  alternates: {
    languages: { en: '/products/new-arrivals/', vi: '/vi/products/new-arrivals/' },
  },
}

export default function Page() {
  return (
    <main lang="en">
      <CategoryHero
        imageAlt="New arrivals at Atelier Pascale"
        title="New Arrivals"
        description="Recent finds, picked for their texture and proportions and for how they make a room feel."
        imagePath="Home Accessories/Home Accessories 1.jpg"
      />

      <section className="bg-ap-paper px-5 pb-20 pt-8 text-ap-ink md:px-8 md:pb-28 md:pt-10 xl:px-12 xl:pt-12">
        <div className="mx-auto max-w-[76rem]">
          <NewestProducts language="en" limit={12} />

          <div className="mt-14 flex flex-col gap-6 border-t border-ap-ink/25 pt-6 md:flex-row md:items-center md:justify-between">
            <p className="max-w-2xl text-base leading-7 text-ap-ink/70 xl:text-lg xl:leading-8">
              Like something you see? Get in touch to find out more.
            </p>
            <EnquiryLink language="en" />
          </div>
        </div>
      </section>
    </main>
  )
}
