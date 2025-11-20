import PropTypes from 'prop-types'
import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { ModalShell } from '../ModalShell.jsx'
import { getProjects } from '../../../lib/content.js'
import { getLogoSrc } from '../../../constants/logoMap.js'

const chipVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: (index) => ({ opacity: 1, y: 0, transition: { delay: 0.1 + index * 0.08 } }),
}

export function ProjectModal({ projectId }) {
  const project = useMemo(() => getProjects().find((entry) => entry.id === projectId), [projectId])

  if (!project) {
    return null
  }

  return (
    <ModalShell
      title={project.title}
      tagline="Project Exhibit Brief"
    >
      <div className="space-y-6 text-slate-100">
        <div className="grid gap-5 md:grid-cols-[minmax(0,3fr)_minmax(0,2.2fr)] items-start">
          {/* Overview & mission */}
          <div className="space-y-4">
            <div className="glass-card border border-white/10 bg-slate-950/70 p-5">
              <p className="text-xs uppercase text-aurora-cyan/70" style={{ letterSpacing: '0.35em' }}>Overview</p>
              <p className="mt-2 text-base leading-relaxed text-slate-100/85">
                {project.summary}
              </p>
              <div className="mt-4 grid gap-3 text-sm md:grid-cols-2">
                <div className="rounded-2xl border border-aurora-cyan/20 bg-aurora-cyan/5 px-3 py-2">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-aurora-cyan/70">Mission Highlight</p>
                  <p className="mt-1 text-slate-100/85">{project.highlight}</p>
                </div>
                <div className="rounded-2xl border border-aurora-cyan/10 bg-slate-950/60 px-3 py-2 text-xs text-slate-200/85">
                  <p className="text-[10px] uppercase tracking-[0.28em] text-aurora-cyan/70">Project Type</p>
                  <p className="mt-1">End-to-end application with a focus on real users and production-ready flows.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Technologies gallery for this project */}
          <div className="glass-card border border-aurora-magenta/10 bg-aurora-magenta/5 p-5">
            <h3 className="font-display text-lg text-white">Technologies Used</h3>
            <p className="mt-1 text-xs uppercase tracking-[0.3em] text-aurora-cyan/70">Stack for this project</p>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-2">
              {project.tech.map((tech, index) => {
                const logo = getLogoSrc(tech)
                return (
                  <motion.div
                    key={tech}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-3"
                    variants={chipVariants}
                    initial="hidden"
                    animate="visible"
                    custom={index}
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900/80">
                      <img src={logo} alt={tech} className="h-8 w-8 object-contain" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-slate-50">{tech}</span>
                      <span className="text-[10px] text-slate-300/80">Used as part of this project's core stack.</span>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="glass-card border border-white/10 bg-slate-950/70 p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase text-aurora-cyan/70" style={{ letterSpacing: '0.4em' }}>Repository</p>
              <p className="mt-1 text-xs text-slate-300/80">Explore source, architecture and implementation details.</p>
            </div>
            <a
              className="inline-flex items-center gap-3 rounded-2xl border border-aurora-cyan/20 bg-aurora-cyan/10 px-4 py-2 text-sm text-aurora-cyan/80 transition hover-border-aurora-magenta/40 hover-text-aurora-magenta"
              href={project.repo}
              target="_blank"
              rel="noreferrer"
            >
              Visit GitHub
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </ModalShell>
  )
}

ProjectModal.propTypes = {
  projectId: PropTypes.string.isRequired,
}
