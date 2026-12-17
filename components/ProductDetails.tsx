import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronLeft } from 'lucide-react'
import prisma from '@/lib/prisma'
import { photoUrl } from '@/app/photoUrl'

type ProductDetailsProps = {
  id: string // product id from the url, e.g. '5'
  language: 'en' | 'vi'
}

// One product's page: photo on the left, details on the right (stacked on phones)
async function ProductDetails({ id, language }: ProductDetailsProps) {
  // 'abc' isn't a product id, so show the 404 page
  if (isNaN(Number(id))) notFound()

  const product = await prisma.product.findUnique({
    where: { id: Number(id) },
    include: { category: true },
  })

  if (!product) notFound()

  const isVietnamese = language === 'vi'
  const prefix = isVietnamese ? '/vi' : ''

  return (
    <main lang={language} className="bg-ap-paper pt-[72px] text-ap-ink md:grid md:grid-cols-2">
      {/* left: the photo */}
      <div className="relative bg-ap-beige">
        <Image
          width={1200}
          height={1500}
          src={photoUrl(product.photoPaths[0])}
          alt={isVietnamese ? product.nameVi : product.nameEn}
          className="aspect-[4/5] w-full object-cover md:h-screen"
        />

        {/* back to the list */}
        <Link
          href={`${prefix}/products/${product.category.slug}`}
          aria-label="Back"
          className="absolute left-5 top-5 rounded-full bg-ap-paper p-2 md:left-8 md:top-8 xl:left-12 xl:top-12 xl:p-3"
        >
          <ChevronLeft className="h-5 w-5 xl:h-6 xl:w-6" />
        </Link>
      </div>

      {/* right: the details */}
      <div className="px-5 py-10 md:flex md:items-center md:justify-center md:px-8 md:py-16 xl:px-12 xl:py-20">
        <div className="md:w-80 xl:w-96">
          <p className="text-sm text-ap-ink/60 xl:text-base">
            {isVietnamese ? product.category.nameVi : product.category.nameEn}
          </p>

          <h1 className="mt-2 text-2xl md:text-3xl xl:text-4xl">{isVietnamese ? product.nameVi : product.nameEn}</h1>

          <Link
            href={`${prefix}/contact`}
            className="mt-8 block rounded-full bg-ap-ink py-3 text-center text-base text-ap-paper md:mt-10 md:py-4 xl:text-lg"
          >
            {isVietnamese ? 'Liên hệ tư vấn' : 'Enquire about this piece'}
          </Link>

          <p className="mt-8 text-sm leading-6 text-ap-ink/70 md:mt-10 xl:text-base xl:leading-7">
            {isVietnamese ? product.descriptionVi : product.descriptionEn}
          </p>
        </div>
      </div>
    </main>
  )
}

export default ProductDetails
