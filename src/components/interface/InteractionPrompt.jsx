import { memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useExperienceStore } from '../../stores/useExperienceStore.js'
import { AnalogControls } from './controls/AnalogControls.jsx'

const promptVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

function InteractionPromptComponent() {
  const inputScheme = useExperienceStore((state) => state.player.inputScheme)
  const isMobile = useExperienceStore((state) => state.player.isMobile)
  const activeOverlay = useExperienceStore((state) => state.activeOverlay)
  const focusTarget = useExperienceStore((state) => state.focusTarget)
  const triggerInteraction = useExperienceStore((state) => state.triggerInteraction)

  if (activeOverlay) {
    return <AnalogControls />
  }

  return (
    <div className="pointer-events-none relative mb-8 flex flex-col items-center justify-end px-6">
      {isMobile && <AnalogControls className="mb-6" />}
      <AnimatePresence mode="wait">
        {focusTarget ? null : (
          <motion.div
            key={`idle-${inputScheme}`}
            className="pointer-events-auto flex w-[min(360px,85vw)] items-center justify-between rounded-3xl border border-white/10 bg-slate-950/60 px-6 py-4 text-xs text-slate-100 shadow-[0_0_24px_rgba(9,26,61,0.6)]"
            variants={promptVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <div className="ml-4 h-12 w-12 animate-[pulse_2.2s_infinite] rounded-full bg-gradient-to-br from-aurora-cyan/30 via-aurora-magenta/20 to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export const InteractionPrompt = memo(InteractionPromptComponent)
