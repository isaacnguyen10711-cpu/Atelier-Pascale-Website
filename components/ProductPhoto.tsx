import Image from 'next/image'
import { photoUrl } from '@/app/photoUrl'

type ProductPhotoProps = {
  path: string // where the photo lives in S3, e.g. 'gifts/Pic 1.jpg'
  alt: string
  className: string // the photo's layout, e.g. 'aspect-[4/5] object-cover md:h-[30rem]'
}

// Classes every product photo shares: full width, and a slow zoom on hover
const baseClassName = 'w-full transition duration-500 hover:scale-105'

// Shows one product photo from the S3 bucket
function ProductPhoto({ path, alt, className }: ProductPhotoProps) {
  return (
    <div className="h-full">
      <Image width={1200} height={1500} src={photoUrl(path)} alt={alt} className={`${baseClassName} ${className}`} />
    </div>
  )
}

export default ProductPhoto
