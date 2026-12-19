import type { Metadata } from 'next'
import CategoryHero from '@/components/products/CategoryHero'
import EnquiryLink from '@/components/products/EnquiryLink'
import NewestProducts from '@/components/products/NewestProducts'

// same as the english page, grab fresh data every visit
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: { absolute: 'Mẫu mới | Atelier Pascale' },
  description: 'Những mẫu mới được chọn lọc qua chất liệu, đường nét và cảm xúc mà chúng mang đến cho không gian.',
  alternates: {
    languages: { en: '/products/new-arrivals/', vi: '/vi/products/new-arrivals/' },
  },
  openGraph: {
    title: 'Mẫu mới | Atelier Pascale',
    description: 'Những mẫu mới được chọn lọc qua chất liệu, đường nét và cảm xúc mà chúng mang đến cho không gian.',
    locale: 'vi_VN',
  },
}

export default function Page() {
  return (
    <main lang="vi">
      <CategoryHero
        imageAlt="Mẫu mới tại Atelier Pascale"
        title="Mẫu mới"
        description="Những mẫu mới được chọn lọc qua chất liệu, đường nét và cảm xúc mà chúng mang đến cho không gian."
        imagePath="Home Accessories/Home Accessories 1.jpg"
      />

      <section className="bg-ap-paper px-5 pb-20 pt-8 text-ap-ink md:px-8 md:pb-28 md:pt-10 xl:px-12 xl:pt-12">
        <div className="mx-auto max-w-[76rem]">
          <NewestProducts language="vi" limit={12} />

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
