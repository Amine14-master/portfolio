import PropTypes from 'prop-types'
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { useExperienceStore } from '../../stores/useExperienceStore.js'

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
}

const panelVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { ease: 'easeOut', duration: 0.4 } },
  exit: { opacity: 0, y: 30, scale: 0.97 },
}

export function ModalShell({ title, tagline, onClose, children }) {
  const clearOverlay = useExperienceStore((state) => state.clearOverlay)

  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.key === 'Escape') {
        clearOverlay()
        onClose?.()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [clearOverlay, onClose])

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      clearOverlay()
      onClose?.()
    }
  }

  return (
    <motion.div
      className="pointer-events-auto fixed inset-0 z-[400] flex items-center justify-center bg-slate-950/70 backdrop-blur-xl"
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onMouseDown={handleBackdropClick}
    >
      <motion.div
        className="glass-card relative w-[min(720px,90vw)] max-h-[80vh] overflow-y-auto border border-white/10 p-8"
        variants={panelVariants}
      >
        <button
          type="button"
          className="modal-close-button pointer-events-auto absolute right-5 top-5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs uppercase text-aurora-magenta/80 transition"
          style={{ letterSpacing: '0.3em' }}
          onClick={() => {
            clearOverlay()
            onClose?.()
          }}
        >
          Close
        </button>
        <div className="space-y-6">
          <div>
            {tagline && (
              <p className="text-xs uppercase text-aurora-cyan/70" style={{ letterSpacing: '0.5em' }}>{tagline}</p>
            )}
            <h2 className="mt-3 font-display text-3xl text-white">{title}</h2>
          </div>
          {children}
        </div>
      </motion.div>
    </motion.div>
  )
}

ModalShell.propTypes = {
  title: PropTypes.string.isRequired,
  tagline: PropTypes.string,
  onClose: PropTypes.func,
  children: PropTypes.node.isRequired,
}
