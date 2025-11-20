import { motion } from 'framer-motion'
import { useExperienceStore } from '../../stores/useExperienceStore.js'
import { ModalShell } from './ModalShell.jsx'

const panelVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0 },
}

export function GoalModal() {
  const activeOverlay = useExperienceStore((state) => state.activeOverlay)
  const clearOverlay = useExperienceStore((state) => state.clearOverlay)
  const progress = useExperienceStore((state) => state.progress)

  if (!activeOverlay || activeOverlay.type !== 'goal') return null

  const isFullExplore = activeOverlay.id === 'complete'

  return (
    <ModalShell
      title={isFullExplore ? 'Museum Fully Explored' : 'Goal Reached'}
      tagline={isFullExplore ? 'Completion Unlocked' : 'Milestone Unlocked'}
    >
      <motion.div
        className="space-y-6 text-slate-100"
        variants={panelVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="glass-card shimmer-surface border border-aurora-cyan/30 bg-slate-950/70 p-6 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-aurora-cyan/70">Congratulations</p>
          <p className="mt-3 font-display text-2xl text-white">
            {isFullExplore ? 'You explored every exhibit in this portfolio.' : 'You reached the central goal of this experience.'}
          </p>
          <p className="mt-2 text-sm text-slate-200/80">
            Thank you for taking the time to walk through this 3D museum of projects, skills, and ideas.
          </p>
          <p className="mt-4 text-xs text-slate-300/80">
            Nodes visited: <span className="font-mono text-aurora-cyan/90">{progress.visitedNodes.length}</span>
          </p>
        </div>
        <div className="flex justify-end">
          <button
            type="button"
            className="pointer-events-auto inline-flex items-center gap-2 rounded-2xl border border-aurora-magenta/40 bg-aurora-magenta/20 px-4 py-2 text-sm text-aurora-magenta/90 hover-border-white/60 hover-bg-aurora-magenta/50 transition modal-close-button"
            onClick={clearOverlay}
          >
            Close
          </button>
        </div>
      </motion.div>
    </ModalShell>
  )
}
