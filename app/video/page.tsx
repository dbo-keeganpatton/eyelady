import { Suspense } from 'react'
import VideoBrowser from '@/components/video/VideoBrowser'

export default function Video() {
  return (
    <>
      <h1 className="sr-only">Eyelady videos</h1>
      <Suspense fallback={<div className="flex-1" />}>
        <VideoBrowser />
      </Suspense>
    </>
  )
}
