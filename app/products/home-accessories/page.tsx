import type { Metadata } from 'next'
import homeDecorHeroImage from '@/assets/images/Background/HomeDecorBackground.jpg'
import CategoryHero from '@/components/products/CategoryHero'
import EnquiryLink from '@/components/products/EnquiryLink'
import ProductList from '@/components/products/ProductList'
import SubcategoryFilter from '@/components/products/SubcategoryFilter'

// fetch fresh from the db on every visit, so new products show up straight away
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Home Accessories',
  description: 'Small pieces that bring colour and character into the home.',
  alternates: {
    languages: { en: '/products/home-accessories/', vi: '/vi/products/home-accessories/' },
  },
}

type PageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function Page({ searchParams }: PageProps) {
  // the picked filter from the url, e.g. ?subcategory=vases
  const { subcategory } = await searchParams
  // it's a list if the url has it twice, so only use it when it's a single value
  const pickedSubcategory = typeof subcategory === 'string' ? subcategory : undefined

  return (
    <main lang="en">
      <CategoryHero
        imageAlt="Home accessories at Atelier Pascale"
        title="Home Accessories"
        description="Small pieces that bring colour and character into the home."
        image={homeDecorHeroImage}
      />

      <section className="bg-ap-paper px-5 pb-20 pt-8 text-ap-ink md:px-8 md:pb-28 md:pt-10 xl:px-12 xl:pt-12">
        <div className="mx-auto max-w-[76rem]">
          <SubcategoryFilter category="home-accessories" selected={pickedSubcategory} language="en" />
          <ProductList category="home-accessories" subcategory={pickedSubcategory} language="en" />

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
