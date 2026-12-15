import { notFound } from 'next/navigation'
import { DataPage } from '@/components/data/data-page'
import { CROP_ORDER, CROPS, isCropId } from '@/lib/data/config'
import { BRAND } from '@/lib/brand'

export function generateStaticParams() {
  return CROP_ORDER.map((crop) => ({ crop }))
}

export async function generateMetadata({ params }: { params: Promise<{ crop: string }> }) {
  const { crop } = await params
  return { title: isCropId(crop) ? `${CROPS[crop].title} | ${BRAND}` : `Scan data | ${BRAND}` }
}

export default async function CropDataPage({ params }: { params: Promise<{ crop: string }> }) {
  const { crop } = await params
  if (!isCropId(crop)) notFound()
  return <DataPage key={crop} cropId={crop} />
}
