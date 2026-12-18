import Image from 'next/image'
import Reveal from '@/components/ui/Reveal'
import { photoUrl } from '@/app/photoUrl'

type CategoryHeroProps = {
  title: string
  description: string
  imagePath: string // where the photo lives in S3, e.g. 'Background/GiftBackground.jpg'
  imageAlt?: string
  imagePosition?: string
}

function CategoryHero({
  title,
  description,
  imagePath,
  imageAlt,
  imagePosition = 'object-center',
}: CategoryHeroProps) {
  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden bg-ap-ink text-ap-paper">
      <Image
        fill
        preload
        src={photoUrl(imagePath)}
        alt={imageAlt ?? `${title} collection at Atelier Pascale`}
        fetchPriority="high"
        className={`absolute inset-0 h-full w-full object-cover ${imagePosition}`}
      />
      <div className="absolute inset-0 bg-ap-ink/55" />

      <div className="relative mx-auto w-full max-w-[76rem] px-5 pt-20 md:px-8 xl:px-12">
        <div className="ml-auto max-w-3xl text-right">
          <Reveal>
            <h1 className="font-sans text-4xl font-normal leading-tight md:text-5xl xl:text-6xl">
              {title}
            </h1>
          </Reveal>
          <Reveal delay={0.4}>
            <p className="ml-auto mt-6 max-w-xl text-base leading-7 text-ap-paper/90 xl:text-lg xl:leading-8">
              {description}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default CategoryHero
