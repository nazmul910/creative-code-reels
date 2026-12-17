import { lazy, Suspense, useCallback, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/cormorant-garamond/500-italic.css'
import '@fontsource/cormorant-garamond/500.css'
import '@fontsource/manrope/400.css'
import '@fontsource/manrope/600.css'
import './styles.css'
import GardenIntro from './ui/GardenIntro'

const gardenModule = import('./App')
const Garden = lazy(() => gardenModule)
const exporting = new URLSearchParams(window.location.search).has('render')

function GardenPage() {
  const [mountGarden, setMountGarden] = useState(exporting)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(exporting)
  const onReveal = useCallback(() => setMountGarden(true), [])
  const onReady = useCallback(() => setReady(true), [])
  const onFinish = useCallback(() => setPlaying(true), [])

  return (
    <>
      {mountGarden && <Suspense fallback={null}><Garden playing={playing} onReady={onReady} /></Suspense>}
      {!playing && <GardenIntro ready={ready} onReveal={onReveal} onFinish={onFinish} />}
    </>
  )
}

createRoot(document.getElementById('root')).render(<GardenPage />)
