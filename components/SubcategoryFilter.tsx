import prisma from '@/lib/prisma'
import SubcategoryDropdown from './SubcategoryDropdown'

type SubcategoryFilterProps = {
  category: string // the category's slug, e.g. 'home-accessories'
  selected?: string // slug of the picked subcategory
  language: 'en' | 'vi'
}

// Gets the subcategories from the db and shows them in a dropdown
async function SubcategoryFilter({ category, selected, language }: SubcategoryFilterProps) {
  const subcategories = await prisma.subcategory.findMany({
    where: { category: { slug: category } },
    orderBy: { id: 'asc' },
  })

  const pagePath = language === 'vi' ? `/vi/products/${category}` : `/products/${category}`

  return (
    // left on phones, on the right from md up
    <div className="mb-6 flex md:mb-8 md:justify-end">
      <SubcategoryDropdown
        subcategories={subcategories}
        selected={selected}
        pagePath={pagePath}
        language={language}
      />
    </div>
  )
}

export default SubcategoryFilter
