import Link from 'next/link'
import prisma from '@/lib/prisma'
import ProductPhoto from './ProductPhoto'
import Reveal from '@/components/ui/Reveal'

type ProductListProps = {
  category: string // the category's slug in the db, e.g. 'home-accessories'
  subcategory?: string // only show this subcategory, e.g. 'vases'. Leave out to show all
  language: 'en' | 'vi'
}

// Gets the products in one category from the db and shows them in a grid.
// Any page can use it, just tell it which category and language.
async function ProductList({ category, subcategory, language }: ProductListProps) {
  const products = await prisma.product.findMany({
    where: {
      category: { slug: category },
      // undefined means prisma skips this check, so every subcategory shows
      subcategory: subcategory ? { slug: subcategory } : undefined,
    },
    orderBy: { id: 'asc' },
  })

  if (products.length === 0) {
    return (
      <p className="text-base leading-7 text-ap-ink/70">
        {language === 'vi' ? 'Chưa có sản phẩm nào.' : 'No products yet.'}
      </p>
    )
  }

  return (
    // 2 per row on phones, 4 per row from md up
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-6 md:gap-y-10 xl:gap-x-8 xl:gap-y-12">
      {products.map((product) => {
        const name = language === 'vi' ? product.nameVi : product.nameEn
        const firstPhoto = product.photoPaths[0]

        // skip products that don't have a photo yet
        if (!firstPhoto) return null

        // e.g. '/products/home-accessories/5' or '/vi/products/home-accessories/5'
        const detailsPath = `${language === 'vi' ? '/vi' : ''}/products/${category}/${product.id}`

        return (
          <Reveal key={product.id}>
            <Link href={detailsPath}>
              <figure>
                <div className="overflow-hidden bg-ap-beige">
                  <ProductPhoto path={firstPhoto} alt={name} className="aspect-[4/5] object-cover" />
                </div>
                <figcaption className="mt-2 text-base font-semibold leading-6 text-ap-ink md:mt-3 xl:text-lg">
                  {name}
                </figcaption>
              </figure>
            </Link>
          </Reveal>
        )
      })}
    </div>
  )
}

export default ProductList
