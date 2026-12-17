'use client'

import { usePathname } from 'next/navigation'
import { ArrowUpRight } from 'lucide-react'
import Reveal from '../../components/Reveal'

const emailAddress = 'Ngohaap@gmail.com'

function ContactPage() {
  const pathname = usePathname()
  const language = pathname?.split('/')[1] === 'vi' ? 'vi' : 'en'
  const isVietnamese = language === 'vi'

  return (
    <main lang={language} className="bg-ap-paper text-ap-ink">
      <section className="flex min-h-screen items-center px-5 pb-20 pt-36 md:px-8 md:pb-24 md:pt-32 xl:px-12">
        <div className="mx-auto grid w-full max-w-[76rem] gap-16 md:grid-cols-12 md:items-center md:gap-12">
          <Reveal className="md:col-span-5">
            <h1 className="font-sans text-3xl font-normal leading-tight md:text-4xl xl:text-5xl">
              {isVietnamese ? 'Liên hệ' : 'Contact us'}
            </h1>
          </Reveal>

          <div className="md:col-span-7">
            <Reveal>
              <h2 className="font-sans text-2xl font-normal leading-snug md:text-3xl xl:text-4xl">
                {isVietnamese ? 'Bắt đầu cuộc trò chuyện' : 'Start a conversation'}
              </h2>
              <p className="mt-5 max-w-lg text-base leading-7 text-ap-ink/70 xl:text-lg xl:leading-8">
                {isVietnamese
                  ? 'Hãy cho chúng tôi biết món đồ bạn quan tâm, chúng tôi sẽ giúp bạn tìm hiểu thêm.'
                  : "Tell us what caught your eye and we'll help with the details."}
              </p>
            </Reveal>

            <Reveal>
              <div className="mt-10 border-t border-ap-ink/25 py-7">
                <h3 className="text-lg font-semibold xl:text-xl">
                  {isVietnamese ? 'Tư vấn sản phẩm' : 'Product enquiries'}
                </h3>
                <p className="mt-3 max-w-xl text-base leading-7 text-ap-ink/70 xl:text-lg xl:leading-8">
                  {isVietnamese
                    ? 'Để kiểm tra tình trạng còn hàng, tìm hiểu chất liệu hoặc được tư vấn lựa chọn, hãy gọi điện hoặc nhắn tin cho chúng tôi trên Facebook.'
                    : 'For availability, materials or help choosing a piece, call us or send a message on Facebook.'}
                </p>
                <div className="mt-5 flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-7">
                  <a
                    href="tel:+84945597231"
                    className="text-base font-semibold xl:text-lg underline decoration-ap-ink/35 underline-offset-4 transition hover:decoration-ap-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ap-ink"
                  >
                    +84 945597231
                  </a>
                  <a
                    href="https://www.facebook.com/TraditionalLacquer/#"
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-3 text-base font-semibold xl:text-lg underline decoration-ap-ink/35 underline-offset-4 transition hover:decoration-ap-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ap-ink"
                  >
                    {isVietnamese ? 'Nhắn tin qua Facebook' : 'Message us on Facebook'}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition group-hover:-translate-y-1 group-hover:translate-x-1"
                      strokeWidth={2}
                    />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <div className="border-t border-ap-ink/25 py-7">
                <h3 className="text-lg font-semibold xl:text-xl">
                  {isVietnamese ? 'Liên hệ qua email' : 'Email enquiries'}
                </h3>
                <p className="mt-3 max-w-xl text-base leading-7 text-ap-ink/70 xl:text-lg xl:leading-8">
                  {isVietnamese
                    ? 'Nếu có câu hỏi hoặc cần thông tin chi tiết, hãy liên hệ với chúng tôi qua email.'
                    : 'For general questions or detailed enquiries, contact us by email.'}
                </p>
                <a
                  href={`mailto:${emailAddress}`}
                  className="mt-5 inline-block break-all text-base font-semibold xl:text-lg underline decoration-ap-ink/35 underline-offset-4 transition hover:decoration-ap-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ap-ink"
                >
                  {emailAddress}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  )
}

export default ContactPage
