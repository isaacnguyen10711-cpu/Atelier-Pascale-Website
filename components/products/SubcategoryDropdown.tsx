'use client'

import { useRouter } from 'next/navigation'

type Subcategory = {
  slug: string
  nameEn: string
  nameVi: string
}

type SubcategoryDropdownProps = {
  subcategories: Subcategory[]
  selected?: string // slug of the picked subcategory
  pagePath: string // e.g. '/products/home-accessories'
  language: 'en' | 'vi'
}

// Client component because it needs onChange to change the url
function SubcategoryDropdown({ subcategories, selected, pagePath, language }: SubcategoryDropdownProps) {
  const router = useRouter()

  return (
    <select
      value={selected || ''}
      // go to the same page with the picked subcategory in the url
      onChange={(event) => router.push(`${pagePath}?subcategory=${event.target.value}`, { scroll: false })}
      className="cursor-pointer border border-ap-ink/30 bg-ap-paper px-4 py-2 text-sm font-semibold text-ap-ink transition hover:bg-ap-beige xl:text-base"
    >
      <option value="">{language === 'vi' ? 'Tất cả' : 'All'}</option>

      {subcategories.map((subcategory) => (
        <option key={subcategory.slug} value={subcategory.slug}>
          {language === 'vi' ? subcategory.nameVi : subcategory.nameEn}
        </option>
      ))}
    </select>
  )
}

export default SubcategoryDropdown
