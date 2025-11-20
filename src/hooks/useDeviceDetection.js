import { useEffect } from 'react'
import { useExperienceStore } from '../stores/useExperienceStore.js'

const MOBILE_BREAKPOINT = 820

export function useDeviceDetection() {
  const setMobile = useExperienceStore((state) => state.setMobile)
  const setInputScheme = useExperienceStore((state) => state.setInputScheme)

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`)

    const handler = (event) => {
      const isMobile = event.matches
      setMobile(isMobile)
      setInputScheme(isMobile ? 'touch' : 'keyboard')
    }

    handler(mql)
    mql.addEventListener('change', handler)

    return () => {
      mql.removeEventListener('change', handler)
    }
  }, [setInputScheme, setMobile])
}
