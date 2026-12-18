import type { Metadata } from 'next'
import homeDecorHeroImage from '@/assets/images/Background/HomeDecorBackground.jpg'
import CategoryHero from '@/components/products/CategoryHero'
import EnquiryLink from '@/components/products/EnquiryLink'
import ProductList from '@/components/products/ProductList'
import SubcategoryFilter from '@/components/products/SubcategoryFilter'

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

type PageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function Page({ searchParams }: PageProps) {
  // the picked filter from the url, e.g. ?subcategory=vases
  const { subcategory } = await searchParams
  // it's a list if the url has it twice, so only use it when it's a single value
  const pickedSubcategory = typeof subcategory === 'string' ? subcategory : undefined

  return (
    <main lang="vi">
      <CategoryHero
        imageAlt="Phụ kiện trang trí tại Atelier Pascale"
        title="Phụ kiện trang trí"
        description="Những món đồ nhỏ mang thêm màu sắc và cá tính cho không gian sống."
        image={homeDecorHeroImage}
      />

      <section className="bg-ap-paper px-5 pb-20 pt-8 text-ap-ink md:px-8 md:pb-28 md:pt-10 xl:px-12 xl:pt-12">
        <div className="mx-auto max-w-[76rem]">
          <SubcategoryFilter category="home-accessories" selected={pickedSubcategory} language="vi" />
          <ProductList category="home-accessories" subcategory={pickedSubcategory} language="vi" />

          <div className="mt-14 flex flex-col gap-6 border-t border-ap-ink/25 pt-6 md:flex-row md:items-center md:justify-between">
            <p className="max-w-2xl text-base leading-7 text-ap-ink/70 xl:text-lg xl:leading-8">
              Bạn thích món nào? Hãy liên hệ để biết thêm chi tiết.
            </p>
            <EnquiryLink language="vi" />
          </div>
        </div>
      </section>
    </main>
  )
}
