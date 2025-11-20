import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { KeyboardControls } from '@react-three/drei'
import { Physics } from '@react-three/rapier'
import { MuseumScene } from './components/scene/MuseumScene.jsx'
import { ExperienceLighting } from './components/scene/ExperienceLighting.jsx'
import { InterfaceOverlay } from './components/interface/InterfaceOverlay.jsx'
import { SceneLoader } from './components/ui/SceneLoader.jsx'
import { PlayerRig } from './components/scene/PlayerRig.jsx'
import { Landing } from './components/landing/Landing.jsx'

function App() {
  const [started, setStarted] = useState(false)

  if (!started) {
    return <Landing onStart={() => setStarted(true)} />
  }

  return (
    <div className="relative w-full overflow-hidden" style={{ minHeight: '100vh' }}>
      <Canvas
        shadows
        camera={{ position: [6, 6, 12], fov: 45 }}
        gl={{ antialias: true, physicallyCorrectLights: true }}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      >
        <KeyboardControls
          map={[
            { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
            { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
            { name: 'left', keys: ['ArrowLeft', 'KeyA'] },
            { name: 'right', keys: ['ArrowRight', 'KeyD'] },
            { name: 'jump', keys: ['Space'] },
            { name: 'interact', keys: ['Enter', 'KeyE'] },
          ]}
        >
          <Suspense fallback={null}>
            <color attach="background" args={["#040615"]} />
            <fog attach="fog" args={["#040615", 12, 45]} />
            <ExperienceLighting />
            <Physics
              gravity={[0, -9.81, 0]}
              timeStep="vary"
              colliders="hull"
            >
              <MuseumScene />
              <PlayerRig />
            </Physics>
          </Suspense>
        </KeyboardControls>
      </Canvas>

      <Suspense fallback={<SceneLoader intent="interface" />}>
        <InterfaceOverlay />
      </Suspense>

      <SceneLoader intent="global" />
    </div>
  )
}

export default App
