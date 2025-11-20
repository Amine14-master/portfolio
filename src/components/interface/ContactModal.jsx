import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { ModalShell } from './ModalShell.jsx'
import { getContact } from '../../lib/content.js'

const infoVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (index) => ({ opacity: 1, y: 0, transition: { delay: 0.1 + index * 0.1 } }),
}

export function ContactModal() {
  const contact = useMemo(() => getContact(), [])

  return (
    <ModalShell
      title="Establish Contact"
      tagline="Mission Control"
    >
      <div className="space-y-6 text-slate-100">
        <p className="text-base leading-relaxed text-slate-100/85">
          Step into direct communication with Chafaa Mohamed Amine for collaborations in product engineering, AI-powered experiences, and immersive interfaces.
        </p>

        <div className="grid gap-5 md:grid-cols-[minmax(0,2.2fr)_minmax(0,2fr)] items-start">
          {/* Left: quick contact actions */}
          <motion.div
            className="glass-card border border-aurora-cyan/15 bg-slate-950/70 p-5 space-y-4"
            variants={infoVariants}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <p className="text-xs uppercase text-aurora-cyan/70" style={{ letterSpacing: '0.4em' }}>
              Direct Contact
            </p>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${contact.email}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-aurora-cyan/25 bg-aurora-cyan/10 px-4 py-2.5 text-aurora-cyan/90 hover-border-aurora-magenta/40 hover-text-aurora-magenta transition"
              >
                <span className="font-medium">Email</span>
                <span className="truncate text-xs">{contact.email}</span>
              </a>
              <a
                href={`tel:${contact.phone}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-aurora-cyan/15 bg-slate-900/70 px-4 py-2.5 text-slate-100 hover-border-aurora-magenta/30 hover-text-aurora-magenta transition"
              >
                <span className="font-medium">Phone</span>
                <span className="truncate text-xs">{contact.phone}</span>
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-aurora-cyan/15 bg-slate-900/80 px-4 py-2.5 text-slate-100 hover-border-aurora-magenta/30 hover-text-aurora-magenta transition"
              >
                <span className="font-medium">GitHub</span>
                <span className="inline-flex items-center gap-1 text-xs">
                  <span className="truncate max-w-[130px]">{contact.github}</span>
                  <span aria-hidden="true">↗</span>
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right: profile + location summary */}
          <motion.div
            className="glass-card border border-aurora-magenta/15 bg-aurora-magenta/5 p-5 space-y-4"
            variants={infoVariants}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            <p className="text-xs uppercase text-aurora-magenta/70" style={{ letterSpacing: '0.4em' }}>
              Profile
            </p>
            <div className="space-y-2 text-sm">
              <p className="font-display text-lg text-white">{contact.name}</p>
              <p className="text-xs text-slate-200/85">
                Software engineer focused on AI-driven products, mobile ecosystems, and immersive 3D experiences.
              </p>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-slate-100/85">
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 px-3 py-2">
                <p className="text-[10px] uppercase tracking-[0.3em] text-aurora-cyan/70">Location</p>
                <p className="mt-1">{contact.country}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 px-3 py-2">
                <p className="text-[10px] uppercase tracking-[0.3em] text-aurora-cyan/70">Time Zone</p>
                <p className="mt-1">UTC+1 (flexible)</p>
              </div>
            </div>
          </motion.div>
        </div>
        <div className="glass-card border border-white/10 bg-slate-950/70 p-5 text-sm text-slate-100/85 space-y-4">
          <div>
            <p className="text-xs uppercase text-aurora-magenta/70" style={{ letterSpacing: '0.4em' }}>
              About Me
            </p>
            <p className="mt-3 flex items-center gap-2 text-slate-100">
              <span className="text-xl">🇩🇿</span>
              <span>23-year-old software engineer from Algeria, focused on crafting high-quality digital experiences.</span>
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-200/90">
              <li>Highly motivated, with a strong sense of ownership and initiative.</li>
              <li>Brings creative product and UX ideas grounded in real-world use cases.</li>
              <li>Accustomed to delivering under pressure and tight timelines.</li>
              <li>Combines AI, mobile, and 3D technologies to design immersive solutions.</li>
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase text-aurora-magenta/70" style={{ letterSpacing: '0.4em' }}>
              Preferred Channels
            </p>
            <p className="mt-3">
              Send a mission brief via email, connect on GitHub, or schedule a call. Expect responsive collaboration and detailed technical follow-ups.
            </p>
          </div>
        </div>
      </div>
    </ModalShell>
  )
}
