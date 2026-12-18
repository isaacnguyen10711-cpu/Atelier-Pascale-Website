'use client'

import { usePathname } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import Reveal from '@/components/ui/Reveal'
import { photoUrl } from '@/app/photoUrl'

// all these photos live in the S3 bucket now
const heroImage = photoUrl('Background/About Background.jpg')
const aboutFirstImage = photoUrl('About/Pic 7.jpg')
const aboutSecondImage = photoUrl('About/Pic 4.jpg')
const aboutThirdImage = photoUrl('About/Pic 9.jpg')
const aboutFourthImage = photoUrl('About/Pic 6.jpg')

function AboutPage() {
  const pathname = usePathname()
  const language = pathname?.split('/')[1] === 'vi' ? 'vi' : 'en'
  const isVietnamese = language === 'vi'
  const prefix = isVietnamese ? '/vi' : ''

  return (
    <main lang={language} className="bg-ap-paper text-ap-ink">
      <section className="relative flex min-h-[100dvh] items-start overflow-hidden bg-ap-ink text-ap-paper">
        <Image
          src={heroImage}
          alt={isVietnamese ? 'Không gian Atelier Pascale' : 'The Atelier Pascale studio'}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
          fill
          preload
        />
        <div className="absolute inset-0 bg-ap-ink/45" />

        <div className="relative mx-auto w-full max-w-[76rem] px-5 pt-48 md:px-8 xl:px-12">
          <div className="ml-auto max-w-2xl text-right">
            <p className="mb-4 text-sm xl:text-base uppercase tracking-widest text-ap-paper/90">
              Atelier Pascale
            </p>
            <h1 className="font-sans text-4xl font-normal leading-tight md:text-5xl xl:text-6xl">
              {isVietnamese ? 'Về chúng tôi' : 'About us'}
            </h1>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-24 xl:px-12 xl:py-32">
        <div className="mx-auto max-w-[76rem]">
          <section className="grid gap-10 md:grid-cols-12 md:items-center xl:gap-16">
            <Reveal className="md:col-span-7 xl:col-span-5">
              <h2 className="font-sans text-2xl font-normal leading-snug md:text-3xl xl:text-4xl">
                {isVietnamese
                  ? 'Hồi sinh nghề sơn mài Việt Nam từ năm 1993'
                  : 'Reviving Vietnamese lacquer since 1993'}
              </h2>
              <p className="mt-6 text-base leading-8 text-ap-ink/75 xl:text-lg">
                {isVietnamese
                  ? 'Năm 1993, ngay sau khi thành lập doanh nghiệp, AP bắt đầu hồi sinh nghệ thuật sơn mài truyền thống của Việt Nam. Hướng đi của chúng tôi là kế thừa và nâng tầm truyền thống sơn mài vốn nổi tiếng thành những sản phẩm nghệ thuật có tính ứng dụng, đồng thời luôn giữ chất lượng và tay nghề ở mức cao nhất.'
                  : 'In 1993, right after it was established as an enterprise, AP began reviving the traditional Vietnamese art of lacquerware. Our approach is to take this well-known lacquer tradition and elevate it into usable art products, while keeping the highest quality and workmanship.'}
              </p>
              <p className="mt-5 text-base leading-8 text-ap-ink/75 xl:text-lg">
                {isVietnamese
                  ? 'Sản phẩm của chúng tôi luôn nổi bật nhờ thiết kế tinh tế và độc đáo, hòa hợp với xu hướng quốc tế đa dạng và hiện đại, cho cả thị trường thương mại lẫn nhà ở.'
                  : 'Our products have always stood apart for their fine and unique designs, which blend into eclectic and modern international trends in both commercial and residential markets.'}
              </p>
              <p className="mt-5 text-base leading-8 text-ap-ink/75 xl:text-lg">
                {isVietnamese
                  ? 'Lượng hàng xuất khẩu của AP ngày càng tăng, và sản phẩm của chúng tôi đang dần được công nhận, có uy tín tại nhiều phòng trưng bày và gallery cao cấp trên thế giới.'
                  : "AP's exports have grown in volume, and our work is steadily gaining recognition and prestige in fine showrooms and galleries around the world."}
              </p>
              <Link
                href={`${prefix}/products/new-arrivals`}
                className="mt-8 inline-block border-b border-ap-ink pb-2 text-base font-semibold xl:text-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ap-ink"
              >
                {isVietnamese ? 'Khám phá bộ sưu tập' : 'See the collection'}
              </Link>
            </Reveal>
            <Reveal className="md:col-span-5 xl:col-span-7">
              <Image
                src={aboutFirstImage}
                alt={
                  isVietnamese
                    ? 'Hai nghệ nhân mài tay một tấm sơn mài trong xưởng'
                    : 'Two artisans sanding a lacquer panel by hand in the workshop'
                }
                loading="lazy"
                width={1200}
                height={1500}
                className="aspect-[4/3] w-full object-cover md:aspect-[4/5] xl:aspect-[4/3]"
              />
            </Reveal>
          </section>

          <section className="mt-20 grid gap-10 border-t border-ap-ink/20 pt-16 md:grid-cols-12 md:items-center xl:gap-16 xl:mt-28 xl:pt-20">
            <Reveal className="md:col-span-5">
              <Image
                src={aboutSecondImage}
                alt={
                  isVietnamese
                    ? 'Người thợ đang chế tác chiếc tủ bằng tay'
                    : 'A maker working on a cabinet by hand'
                }
                loading="lazy"
                width={1200}
                height={1500}
                className="aspect-[4/5] w-full object-cover"
              />
            </Reveal>
            <Reveal className="md:col-span-7">
              <div className="max-w-2xl">
                <h2 className="font-sans text-2xl font-normal leading-snug md:text-3xl xl:text-4xl">
                  {isVietnamese ? 'Tinh hoa từ bàn tay người thợ' : 'Made by hand'}
                </h2>
                <p className="mt-6 text-base leading-8 text-ap-ink/75 xl:text-lg">
                  {isVietnamese
                    ? 'Sản phẩm của chúng tôi còn gồm gốm, sành và nhiều chất liệu kết hợp, như khảm xà cừ, sừng, dát vàng bạc lá và kim loại trên nền sơn mài hoặc mặt đá.'
                    : 'Our products also include ceramics, stoneware and combinations of materials, such as mother-of-pearl, horn, silver and gold leaf, and metals worked into lacquer and stone surfaces.'}
                </p>
                <div className="mt-8 grid gap-7 xl:grid-cols-2">
                  <div>
                    <h3 className="text-base font-semibold xl:text-lg">
                      {isVietnamese ? 'Nghệ nhân truyền thống' : 'Traditional artisans'}
                    </h3>
                    <p className="mt-3 text-base leading-8 text-ap-ink/75 xl:text-lg">
                      {isVietnamese
                        ? 'Toàn bộ những công đoạn tỉ mỉ đều do các nghệ nhân truyền thống lành nghề của chúng tôi thực hiện.'
                        : 'All of this intricate work is done by our skilled traditional artisans.'}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold xl:text-lg">
                      {isVietnamese ? 'Bộ sưu tập chăn ga gối' : 'Bedding Collections'}
                    </h3>
                    <p className="mt-3 text-base leading-8 text-ap-ink/75 xl:text-lg">
                      {isVietnamese
                        ? 'Với Bộ sưu tập chăn ga gối của AP, chúng tôi có thể kết hợp thêu tay và thêu máy cho các dự án thương mại như khăn trải bàn, khăn phủ giường, vỏ gối trang trí, khăn ăn, áo choàng tắm và đồng phục.'
                        : 'For AP Bedding Collections, we can combine handmade and machine embroidery for commercial projects, such as runners, bed covers, decorative pillowcases, napkins, bathrobes and uniforms.'}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          <section className="mt-20 grid gap-10 border-t border-ap-ink/20 pt-16 md:grid-cols-12 md:items-center xl:gap-16 xl:mt-28 xl:pt-20">
            <Reveal className="md:col-span-7 xl:col-span-6">
              <h2 className="font-sans text-2xl font-normal leading-snug md:text-3xl xl:text-4xl">
                {isVietnamese ? 'Sản xuất theo yêu cầu' : 'Custom work for projects'}
              </h2>
              <p className="mt-6 text-base leading-8 text-ap-ink/75 xl:text-lg">
                {isVietnamese
                  ? 'Bên cạnh Bộ sưu tập đồ trang trí nội thất và Bộ sưu tập chăn ga gối của riêng mình, chúng tôi hợp tác chặt chẽ với nhiều khách hàng và nhà thiết kế cho các dự án thương mại để sản xuất số lượng lớn phụ kiện theo yêu cầu như khay, bình, hộp, bát, đáp ứng nhu cầu riêng của từng khách hàng.'
                  : "Alongside our in-house Home Accessory Collections and Bedding Collections, we work closely with many commercial project buyers and designers to produce custom-made accessories in large quantities, such as trays, vases, boxes and bowls, made to each client's specific needs."}
              </p>
              <p className="mt-5 text-base leading-8 text-ap-ink/75 xl:text-lg">
                {isVietnamese
                  ? 'Khi ký hợp đồng, chúng tôi làm mẫu cho tất cả sản phẩm thiết kế riêng để khách hàng duyệt trước khi sản xuất chính thức. Tùy độ phức tạp, mỗi mẫu cần từ 20 đến 30 ngày.'
                  : 'For contracts, we provide samples of all custom-designed products for approval before final production. Depending on how intricate or simple it is, each sample takes 20 to 30 days.'}
              </p>
              <p className="mt-5 text-base leading-8 text-ap-ink/75 xl:text-lg">
                {isVietnamese
                  ? 'Chúng tôi làm việc chặt chẽ với khách hàng và nhà thiết kế để mang đến sản phẩm chất lượng tốt nhất trong ngân sách cho phép. Chúng tôi cũng cung cấp dịch vụ thiết kế ngay tại công ty như một phần của dịch vụ khách hàng.'
                  : 'We work very closely with our buyers and designers to provide the best quality products within the given budget. We also offer in-house design services as part of our customer service.'}
              </p>
              <p className="mt-5 text-base leading-8 text-ap-ink/75 xl:text-lg">
                {isVietnamese
                  ? 'Chúng tôi rất tự hào và luôn đảm bảo cho mọi sản phẩm của AP, với chất lượng và tay nghề ở mức tốt nhất. Để tăng doanh số xuất khẩu, AP sẽ tiếp tục quảng bá ra thị trường nước ngoài và không ngừng cải thiện dịch vụ khách hàng.'
                  : 'We are very proud of, and stand behind, every AP product, made at the finest level of quality and workmanship. To grow its export sales, AP plans to keep marketing overseas and to further improve its customer service.'}
              </p>
            </Reveal>
            <Reveal className="md:col-span-5 xl:col-span-6">
              <Image
                src={aboutThirdImage}
                alt={
                  isVietnamese
                    ? 'Các nghệ nhân cùng mài những chiếc hộp sơn mài tại xưởng'
                    : 'Artisans sanding lacquer boxes together at the workshop'
                }
                loading="lazy"
                width={1200}
                height={1500}
                className="aspect-[4/5] w-full object-cover md:aspect-[7/8]"
              />
            </Reveal>
          </section>

          <section className="mt-20 grid gap-10 border-t border-ap-ink/20 pt-16 md:grid-cols-12 md:items-center xl:gap-16 xl:mt-28 xl:pt-20">
            {/* On phones the photo goes under the text */}
            <Reveal className="order-last md:order-first md:col-span-5 xl:col-span-6">
              <Image
                src={aboutFourthImage}
                alt={
                  isVietnamese
                    ? 'Đội ngũ Atelier Pascale cùng dùng bữa'
                    : 'The Atelier Pascale team sharing a meal together'
                }
                loading="lazy"
                width={1200}
                height={1500}
                className="aspect-[14/15] w-full object-cover"
              />
            </Reveal>
            <Reveal className="md:col-span-7 xl:col-span-6">
              <h2 className="font-sans text-2xl font-normal leading-snug md:text-3xl xl:text-4xl">
                {isVietnamese
                  ? 'Những người đứng sau Atelier Pascale'
                  : 'The people behind Atelier Pascale'}
              </h2>
              <p className="mt-6 text-base leading-8 text-ap-ink/75 xl:text-lg">
                {isVietnamese
                  ? 'Câu chuyện của chúng tôi còn là câu chuyện về những con người tạo nên Atelier Pascale, từ xưởng chế tác đến bộ sưu tập bạn thấy ở đây.'
                  : 'Our story is also about the people who make it possible, from the workshop to the collection you see here.'}
              </p>
              <p className="mt-5 text-base leading-8 text-ap-ink/75 xl:text-lg">
                {isVietnamese
                  ? 'Cùng làm việc và sẻ chia những khoảnh khắc là một phần cuộc sống mỗi ngày tại Atelier Pascale. Sự gắn kết ấy là điều chúng tôi luôn trân trọng.'
                  : 'Working and spending time together is part of everyday life at Atelier Pascale, and that closeness matters a lot to us.'}
              </p>
            </Reveal>
          </section>

          <Reveal>
            <section className="mt-20 flex flex-col gap-8 border-t border-ap-ink/20 pt-10 md:flex-row md:items-center md:justify-between xl:mt-28">
              <div>
                <h2 className="font-sans text-2xl font-normal leading-snug md:text-3xl xl:text-4xl">
                  {isVietnamese ? 'Để chúng tôi giúp bạn lựa chọn' : 'Let us help you choose'}
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-ap-ink/70 xl:text-lg xl:leading-8">
                  {isVietnamese
                    ? 'Bạn đang quan tâm đến một món đồ? Hãy liên hệ để được tư vấn và kiểm tra tình trạng còn hàng.'
                    : 'Have a piece in mind? Get in touch for details and availability.'}
                </p>
              </div>
              <Link
                href={`${prefix}/contact`}
                className="inline-block shrink-0 self-start border border-ap-ink px-8 py-4 text-base font-semibold xl:text-lg transition-colors hover:bg-ap-beige focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ap-ink md:self-auto"
              >
                {isVietnamese ? 'Liên hệ với chúng tôi' : 'Contact us'}
              </Link>
            </section>
          </Reveal>
        </div>
      </section>
    </main>
  )
}

export default AboutPage
