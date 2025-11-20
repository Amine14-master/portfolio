import { useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useExperienceStore } from '../../stores/useExperienceStore.js'
import { InterfaceHud } from './InterfaceHud.jsx'
import { InteractionPrompt } from './InteractionPrompt.jsx'
import { ProjectModal } from './projects/ProjectModal.jsx'
import { SkillModal } from './skills/SkillModal.jsx'
import { ContactModal } from './ContactModal.jsx'
import { GoalModal } from './GoalModal.jsx'
import { getProjects, getSkills } from '../../lib/content.js'
import { useDeviceDetection } from '../../hooks/useDeviceDetection.js'

export function InterfaceOverlay() {
  const loadingState = useExperienceStore((state) => state.loadingState)
  const activeOverlay = useExperienceStore((state) => state.activeOverlay)
  const setInterfaceReady = useExperienceStore((state) => state.setInterfaceReady)
  const progress = useExperienceStore((state) => state.progress)
  const setActiveOverlay = useExperienceStore((state) => state.setActiveOverlay)

  const totalNodesToVisit = useMemo(() => {
    const projects = getProjects()
    const skills = getSkills()
    // +1 for contact hub
    return projects.length + skills.length + 1
  }, [])

  useDeviceDetection()

  useEffect(() => {
    if (!loadingState.interfaceReady) {
      setInterfaceReady()
    }
  }, [loadingState.interfaceReady, setInterfaceReady])

  useEffect(() => {
    if (!activeOverlay && progress.visitedNodes.length >= totalNodesToVisit) {
      setActiveOverlay({ type: 'goal', id: 'complete' })
    }
  }, [activeOverlay, progress.visitedNodes.length, setActiveOverlay, totalNodesToVisit])

  return (
    <div className="pointer-events-none relative flex min-h-screen flex-col justify-between" style={{ zIndex: 150 }}>
      <InterfaceHud />
      <InteractionPrompt />

      <AnimatePresence>
        {activeOverlay?.type === 'project' && (
          <ProjectModal projectId={activeOverlay.id} />
        )}
        {activeOverlay?.type === 'skill' && <SkillModal skillId={activeOverlay.id} />}
        {activeOverlay?.type === 'contact' && <ContactModal />}
        {activeOverlay?.type === 'goal' && <GoalModal />}
      </AnimatePresence>
    </div>
  )
}
