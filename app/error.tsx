'use client' // error pages have to be client components

import Link from 'next/link'
import { usePathname } from 'next/navigation'

type ErrorPageProps = {
  retry: () => void // Next gives us this, it tries loading the page again
}

// Shown when a page crashes, e.g. the database is down
export default function ErrorPage({ retry }: ErrorPageProps) {
  const pathname = usePathname()
  const isVietnamese = pathname.startsWith('/vi')

  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-ap-ink px-5 text-center text-ap-paper">
      <div>
        <h1 className="font-sans text-4xl font-normal leading-tight md:text-5xl xl:text-6xl">
          {isVietnamese ? 'Đã có lỗi xảy ra' : 'Something went wrong'}
        </h1>
        <p className="mt-5">
          {isVietnamese
            ? 'Trang này chưa tải được. Vui lòng thử lại sau giây lát.'
            : "This page couldn't load. Please try again in a moment."}
        </p>
        <div className="mt-8 flex items-center justify-center gap-6">
          <button onClick={retry} className="underline underline-offset-4">
            {isVietnamese ? 'Thử lại' : 'Try again'}
          </button>
          <Link href={isVietnamese ? '/vi' : '/'} className="underline underline-offset-4">
            {isVietnamese ? 'Về trang chủ' : 'Return home'}
          </Link>
        </div>
      </div>
    </main>
  )
}
