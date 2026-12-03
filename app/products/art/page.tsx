'use client'

import { usePathname } from 'next/navigation'
import artHeroImage from '../../../assets/images/Background/ArtBackground.jpg'
import CategoryHero from '../../../components/CategoryHero'
import EnquiryLink from '../../../components/EnquiryLink'
import EditablePhoto from '../../../components/EditablePhoto'
import Reveal from '../../../components/Reveal'

const artPieces = [
  {
    path: 'art/Pic 3.jpg',
    alt: {
      en: 'Art 1',
      vi: 'Nghệ thuật 1',
    },
  },
  {
    path: 'art/Pic 9.jpg',
    alt: {
      en: 'Art 2',
      vi: 'Nghệ thuật 2',
    },
  },
  {
    path: 'art/Pic 2.jpg',
    alt: {
      en: 'Art 3',
      vi: 'Nghệ thuật 3',
    },
  },
  {
    path: 'art/Pic 8.jpg',
    alt: {
      en: 'Art 4',
      vi: 'Nghệ thuật 4',
    },
  },
  {
    path: 'art/Pic 6.jpg',
    alt: {
      en: 'Art 5',
      vi: 'Nghệ thuật 5',
    },
  },
]

function ArtPage() {
  const pathname = usePathname()
  const language = pathname?.split('/')[1] === 'vi' ? 'vi' : 'en'
  const isVietnamese = language === 'vi'

  return (
    <main lang={language}>
      <CategoryHero
        imageAlt={
          isVietnamese
            ? 'Bộ sưu tập nghệ thuật tại Atelier Pascale'
            : 'Art collection at Atelier Pascale'
        }
        title={isVietnamese ? 'Nghệ thuật' : 'Art'}
        description={
          isVietnamese
            ? 'Những tác phẩm giàu cảm xúc, tạo nên bầu không khí riêng và mời bạn chậm lại để thưởng thức.'
            : 'Expressive pieces that set the mood of a room and reward a longer look.'
        }
        image={artHeroImage}
        imagePosition="object-[center_30%]"
      />

      <section className="bg-ap-paper px-5 py-20 text-ap-ink md:px-8 md:py-28 xl:px-12">
        <div className="mx-auto max-w-[76rem]">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="font-sans text-[26px] font-normal leading-snug md:text-3xl xl:text-4xl">
                {isVietnamese ? 'Nghệ thuật cho không gian sống' : 'Art for thoughtfully arranged rooms'}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-ap-ink/70 xl:text-lg xl:leading-8">
                {isVietnamese
                  ? 'Tranh phong cảnh, tranh hoa lá và tác phẩm sơn mài được chọn lọc để mang chiều sâu, màu sắc và điểm nhấn vào không gian.'
                  : 'Landscapes, botanical works and lacquer pieces that add depth and colour and give a room a clear focal point.'}
              </p>
            </div>
          </Reveal>

          <Reveal className="mt-12">
            <figure>
              <div className="overflow-hidden bg-ap-beige">
                <EditablePhoto
                  path={artPieces[0].path}
                  alt={artPieces[0].alt[language]}
                  className="aspect-[4/3] object-cover md:aspect-auto md:h-[28rem] xl:h-[40rem]"
                />
              </div>
            </figure>
          </Reveal>

          <div className="mt-8 grid gap-8 md:grid-cols-12 md:items-start">
            <Reveal className="md:col-span-5">
              <figure>
                <div className="overflow-hidden bg-ap-beige">
                  <EditablePhoto
                    path={artPieces[1].path}
                    alt={artPieces[1].alt[language]}
                    className="aspect-[4/5] object-cover object-top md:h-[26rem] xl:h-[38rem]"
                  />
                </div>
              </figure>
            </Reveal>

            <Reveal className="md:col-span-7 md:mt-16">
              <figure>
                <div className="overflow-hidden bg-ap-beige">
                  <EditablePhoto
                    path={artPieces[2].path}
                    alt={artPieces[2].alt[language]}
                    className="aspect-[4/3] object-cover md:h-[22rem] xl:h-[30rem]"
                  />
                </div>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-ap-paper px-5 pb-20 pt-8 text-ap-ink md:px-8 md:pb-28 md:pt-16 xl:px-12">
        <div className="mx-auto max-w-[76rem]">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="font-sans text-[26px] font-normal leading-snug md:text-3xl xl:text-4xl">
                {isVietnamese ? 'Tác phẩm sơn mài truyền thống' : 'Traditional lacquer works'}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-ap-ink/70 xl:text-lg xl:leading-8">
                {isVietnamese
                  ? 'Kỹ thuật sơn mài truyền thống mang đến bề mặt phong phú, chi tiết tinh tế và nét đẹp biến đổi theo ánh sáng cho những hình ảnh hoa lá.'
                  : 'Traditional lacquer techniques give these flowers and leaves a deep surface and fine detail, and they look different as the light changes.'}
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-12 md:items-start">
            <Reveal className="md:col-span-5">
              <figure>
                <div className="overflow-hidden bg-ap-beige">
                  <EditablePhoto
                    path={artPieces[3].path}
                    alt={artPieces[3].alt[language]}
                    className="aspect-[4/5] object-cover md:h-[24rem] xl:h-[34rem]"
                  />
                </div>
              </figure>
            </Reveal>

            <Reveal className="md:col-span-7 md:items-start">
              <figure>
                <div className="overflow-hidden bg-ap-beige">
                  <EditablePhoto
                    path={artPieces[4].path}
                    alt={artPieces[4].alt[language]}
                    className="aspect-[4/3] object-cover md:h-[24rem] xl:h-[34rem]"
                  />
                </div>
              </figure>
            </Reveal>
          </div>

          <div className="mt-14 flex flex-col gap-6 border-t border-ap-ink/25 pt-6 md:flex-row md:items-center md:justify-between">
            <p className="max-w-2xl text-base leading-7 text-ap-ink/70 xl:text-lg xl:leading-8">
              {isVietnamese
                ? 'Liên hệ với chúng tôi để tìm hiểu các tác phẩm hiện có, kích thước và lựa chọn phù hợp với không gian của bạn.'
                : 'Ask us about available works, dimensions and finding the right piece for your space.'}
            </p>
            <EnquiryLink language={language} />
          </div>
        </div>
      </section>
    </main>
  )
}

export default ArtPage
