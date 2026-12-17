import prisma from '@/lib/prisma'
import homeDecorHeroImage from '@/assets/images/Background/HomeDecorBackground.jpg'
import CategoryHero from '@/components/CategoryHero'
import EnquiryLink from '@/components/EnquiryLink'
import EditablePhoto from '@/components/EditablePhoto'
import Reveal from '@/components/Reveal'

type HomeAccessoriesPageProps = {
  language: 'en' | 'vi'
}

// Server component, so it can talk to the db directly.
// The interactive bits (EditablePhoto, Reveal) are client components and just get props from here.
async function HomeAccessoriesPage({ language }: HomeAccessoriesPageProps) {
  const isVietnamese = language === 'vi'

  // get every product in the home accessories category, oldest first
  const products = await prisma.product.findMany({
    where: { category: { slug: 'home-accessories' } },
    orderBy: { id: 'asc' },
  })

  return (
    <main lang={language}>
      <CategoryHero
        imageAlt={
          isVietnamese
            ? 'Phụ kiện trang trí tại Atelier Pascale'
            : 'Home accessories at Atelier Pascale'
        }
        title={isVietnamese ? 'Phụ kiện trang trí' : 'Home Accessories'}
        description={
          isVietnamese
            ? 'Những món đồ nhỏ mang thêm màu sắc và cá tính cho không gian sống.'
            : 'Small pieces that bring colour and character into the home.'
        }
        image={homeDecorHeroImage}
      />

      <section className="bg-ap-paper px-5 py-20 text-ap-ink md:px-8 md:py-28 xl:px-12">
        <div className="mx-auto max-w-[76rem]">
          {products.length === 0 ? (
            <p className="text-base leading-7 text-ap-ink/70">
              {isVietnamese ? 'Chưa có sản phẩm nào.' : 'No products yet.'}
            </p>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => {
                const name = isVietnamese ? product.nameVi : product.nameEn
                const firstPhoto = product.photoPaths[0]

                // skip products that don't have a photo yet
                if (!firstPhoto) return null

                return (
                  <Reveal key={product.id}>
                    <figure>
                      <div className="overflow-hidden bg-ap-beige">
                        <EditablePhoto
                          path={firstPhoto}
                          alt={name}
                          className="aspect-[4/5] object-cover"
                        />
                      </div>
                      <figcaption className="mt-3 text-base text-ap-ink/80">{name}</figcaption>
                    </figure>
                  </Reveal>
                )
              })}
            </div>
          )}

          <div className="mt-14 flex flex-col gap-6 border-t border-ap-ink/25 pt-6 md:flex-row md:items-center md:justify-between">
            <p className="max-w-2xl text-base leading-7 text-ap-ink/70 xl:text-lg xl:leading-8">
              {isVietnamese
                ? 'Bạn thích món nào? Hãy liên hệ để biết thêm chi tiết.'
                : 'Like something you see? Get in touch to find out more.'}
            </p>
            <EnquiryLink language={language} />
          </div>
        </div>
      </section>
    </main>
  )
}

export default HomeAccessoriesPage
