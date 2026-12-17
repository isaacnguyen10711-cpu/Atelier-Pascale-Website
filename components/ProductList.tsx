import prisma from '@/lib/prisma'
import ProductPhoto from './ProductPhoto'
import Reveal from './Reveal'

type ProductListProps = {
  category: string // the category's slug in the db, e.g. 'home-accessories'
  language: 'en' | 'vi'
}

// Gets the products in one category from the db and shows them in a grid.
// Any page can use it, just tell it which category and language.
async function ProductList({ category, language }: ProductListProps) {
  const products = await prisma.product.findMany({
    where: { category: { slug: category } },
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
    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => {
        const name = language === 'vi' ? product.nameVi : product.nameEn
        const firstPhoto = product.photoPaths[0]

        // skip products that don't have a photo yet
        if (!firstPhoto) return null

        return (
          <Reveal key={product.id}>
            <figure>
              <div className="overflow-hidden bg-ap-beige">
                <ProductPhoto path={firstPhoto} alt={name} className="aspect-[4/5] object-cover" />
              </div>
              <figcaption className="mt-3 text-base text-ap-ink/80">{name}</figcaption>
            </figure>
          </Reveal>
        )
      })}
    </div>
  )
}

export default ProductList
