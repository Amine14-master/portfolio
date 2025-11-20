import PropTypes from 'prop-types'
import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { ModalShell } from '../ModalShell.jsx'
import { getSkills } from '../../../lib/content.js'

const listVariants = {
  hidden: { opacity: 0, x: -14 },
  visible: (index) => ({ opacity: 1, x: 0, transition: { delay: 0.1 + index * 0.08 } }),
}

export function SkillModal({ skillId }) {
  const skill = useMemo(() => getSkills().find((entry) => entry.id === skillId), [skillId])

  if (!skill) {
    return null
  }

  return (
    <ModalShell
      title={`${skill.label} Capabilities`}
      tagline={`${skill.category}`}
    >
      <div className="space-y-6 text-slate-100">
        <p className="text-base leading-relaxed text-slate-100/80">
          {skill.description}
        </p>
        <div className="glass-card border border-aurora-cyan/10 bg-aurora-cyan/5 p-5">
          <h3 className="font-display text-lg text-white">Showcase Highlights</h3>
          <ul className="mt-3 space-y-3 text-sm text-slate-100/80">
            {skill.highlights.map((highlight, index) => (
              <motion.li
                key={highlight}
                className="flex items-start gap-3"
                variants={listVariants}
                initial="hidden"
                animate="visible"
                custom={index}
              >
                <span className="mt-1 h-2 w-2 rounded-full bg-aurora-cyan"></span>
                <span>{highlight}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </ModalShell>
  )
}

SkillModal.propTypes = {
  skillId: PropTypes.string.isRequired,
}
