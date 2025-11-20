import { memo, useCallback, lazy, Suspense } from 'react'
import PropTypes from 'prop-types'
import { useExperienceStore } from '../../../stores/useExperienceStore.js'

const LazyJoystick = lazy(() => import('react-joystick-component'))

const panelClasses =
  'pointer-events-auto fixed bottom-6 left-6 z-[160] flex flex-col gap-3 text-slate-100'

function AnalogControlsComponent({ className = '' }) {
  const isMobile = useExperienceStore((state) => state.player.isMobile)
  const setAnalogVector = useExperienceStore((state) => state.setAnalogVector)

  const handleMove = useCallback(
    (event) => {
      const force = event.force ?? 0
      const angleRad = (event.angle?.radian ?? 0) * -1
      const vector = {
        x: Math.sin(angleRad) * force,
        z: Math.cos(angleRad) * force * -1,
        magnitude: force,
      }
      setAnalogVector(vector)
    },
    [setAnalogVector]
  )

  const handleStop = useCallback(() => {
    setAnalogVector({ x: 0, z: 0, magnitude: 0 })
  }, [setAnalogVector])

  if (!isMobile) {
    return null
  }

  return (
    <div className={`${panelClasses} ${className}`}>
      <div className="glass-card flex h-32 w-32 items-center justify-center border border-white/10 bg-slate-950/70">
        <Suspense fallback={<div className="h-20 w-20 animate-pulse rounded-full bg-aurora-cyan/20" />}>
          <LazyJoystick
            size={110}
            baseColor="rgba(53, 248, 255, 0.25)"
            stickColor="rgba(255, 30, 205, 0.8)"
            move={handleMove}
            stop={handleStop}
          />
        </Suspense>
      </div>
      <div className="glass-card border border-white/10 bg-slate-900/70 px-4 py-2 text-xs uppercase tracking-[0.3em] text-aurora-cyan/70">
        Glide across the circuit
      </div>
    </div>
  )
}

AnalogControlsComponent.propTypes = {
  className: PropTypes.string,
}

export const AnalogControls = memo(AnalogControlsComponent)
