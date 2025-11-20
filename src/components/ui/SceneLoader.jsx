import PropTypes from 'prop-types'
import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Lottie from 'lottie-react'
import { useExperienceStore } from '../../stores/useExperienceStore.js'
import loaderAnimation from '../../assets/lottie/circuit-loader.json'

const variants = {
  initial: { opacity: 0, scale: 0.95 },
  enter: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.98 },
}

export function SceneLoader({ intent = 'global' }) {
  const loadingState = useExperienceStore((state) => state.loadingState)
  const setSceneReady = useExperienceStore((state) => state.setSceneReady)
  const setInterfaceReady = useExperienceStore((state) => state.setInterfaceReady)

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (intent === 'global') {
        setSceneReady()
      } else {
        setInterfaceReady()
      }
    }, 2400)

    return () => clearTimeout(timeout)
  }, [intent, setInterfaceReady, setSceneReady])

  const isVisible =
    (intent === 'global' && !loadingState.sceneReady) ||
    (intent === 'interface' && !loadingState.interfaceReady)

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/70 backdrop-blur-3xl"
          variants={variants}
          initial="initial"
          animate="enter"
          exit="exit"
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <div className="glass-card relative flex w-[min(420px,90vw)] flex-col items-center gap-6 p-8 text-center">
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-aurora-cyan/15 via-transparent to-aurora-magenta/20"></div>
            <div className="aspect-square w-40">
              <Lottie animationData={loaderAnimation} loop autoplay />
            </div>
            <div className="space-y-2">
              <h2 className="font-display text-2xl tracking-wide text-white">
                Synchronizing the Museum Grid…
              </h2>
              <p className="text-sm text-slate-200/80">
                Calibrating holographic exhibits and preparing immersive traversal.
              </p>
            </div>
            <div className="shimmer-surface h-1.5 w-full rounded-full"></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

SceneLoader.propTypes = {
  intent: PropTypes.oneOf(['global', 'interface']),
}
