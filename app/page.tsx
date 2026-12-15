import { Suspense } from 'react'
import ClientDemo from './ClientDemo'

export default function Page() {
  return (
    <Suspense fallback={null}>
      <ClientDemo />
    </Suspense>
  )
}
