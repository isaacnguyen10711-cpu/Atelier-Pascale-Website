import ProductDetails from '@/components/ProductDetails'

type PageProps = {
  params: Promise<{ id: string }>
}

// e.g. /vi/products/home-accessories/5
export default async function Page({ params }: PageProps) {
  const { id } = await params

  return <ProductDetails id={id} language="vi" />
}
