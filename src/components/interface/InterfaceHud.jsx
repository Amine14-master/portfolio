import { memo } from 'react'
import { motion } from 'framer-motion'
import { useExperienceStore } from '../../stores/useExperienceStore.js'

const topBarVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0 },
}

const statVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (index) => ({ opacity: 1, y: 0, transition: { delay: 0.2 + index * 0.1 } }),
}

function InterfaceHudComponent() {
  const visitedCount = useExperienceStore((state) => state.progress.visitedNodes.length)
  const artifactCount = useExperienceStore((state) => state.progress.collectedArtifacts.length)
  const inputScheme = useExperienceStore((state) => state.player.inputScheme)
  const visitorsCount = 2500 + visitedCount

  return (
    <motion.header
      className="pointer-events-none flex flex-col gap-2 p-4 text-slate-100"
      variants={topBarVariants}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="glass-card pointer-events-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 border border-white/5 bg-slate-950/70 px-4 py-3">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase text-aurora-cyan/70" style={{ letterSpacing: '0.45em' }}>
            Museum Access Granted
          </span>
          <h1 className="font-display text-xl text-white">
            Chafaa Mohamed Amine — Portfolio
          </h1>
        </div>
        <div className="flex flex-wrap gap-2 text-xs">
          <motion.div
            custom={0}
            variants={statVariants}
            initial="hidden"
            animate="visible"
            className="rounded-2xl border border-aurora-cyan/10 bg-aurora-cyan/5 px-3 py-1.5"
          >
            <div className="space-y-1 text-right">
              <span className="block text-xs uppercase tracking-widest text-aurora-cyan/70">
                Visitors
              </span>
              <span className="font-mono text-sm text-white">{visitorsCount}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.header>
  )
}

export const InterfaceHud = memo(InterfaceHudComponent)
