import { useMemo, useRef } from 'react'
import PropTypes from 'prop-types'
import { useLoader, useFrame } from '@react-three/fiber'
import { RigidBody, CuboidCollider, BallCollider } from '@react-three/rapier'
import { Float, Text, Html, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { getProjects, getSkills, getContact } from '../../lib/content.js'
import { getLogoSrc } from '../../constants/logoMap.js'
import { useExperienceStore } from '../../stores/useExperienceStore.js'

const boardMaterial = new THREE.MeshStandardMaterial({
  color: '#050b24',
  metalness: 0.7,
  roughness: 0.18,
  envMapIntensity: 1.4,
})

const traceMaterial = new THREE.MeshStandardMaterial({
  color: '#35f8ff',
  emissive: '#35f8ff',
  emissiveIntensity: 1.1,
  metalness: 0.45,
  roughness: 0.12,
})

export function MuseumScene() {
  const projects = useMemo(() => getProjects(), [])
  const skills = useMemo(() => getSkills(), [])
  const contact = useMemo(() => getContact(), [])

  return (
    <group>
      <CircuitBoard />

      {/* Top-left: skills cluster */}
      <SkillConstellation skills={skills} />

      {/* Top-right: project portals / technologies */}
      {projects.map((project) => (
        <ProjectPortal key={project.id} project={project} />
      ))}

      {/* Bottom-left: contact hub */}
      <ContactBeacon contact={contact} position={[-16, 0, 16]} />

      {/* Bottom-right: about-me pedestal (implemented elsewhere / can be added) */}
      <AmbientEffects />

      {/* Central goal pillar */}
      <GoalPillar position={[0, 0, 0]} />

      {/* Fun interactive obstacles */}
      <FunObstacles />

      {/* Rain of objects */}
      <ObjectRain />
    </group>
  )
}

function CircuitBoard() {
  const dzFlagTexture = useLoader(THREE.TextureLoader, 'https://upload.wikimedia.org/wikipedia/commons/7/77/Flag_of_Algeria.svg')

  return (
    <group>
      <RigidBody type="fixed" colliders={false}>
        <mesh receiveShadow position={[0, -0.35, 0]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[64, 64, 1, 1]} />
          <meshStandardMaterial color="#020513" metalness={0.3} roughness={0.7} />
        </mesh>
        <mesh receiveShadow position={[0, -0.32, 0]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[60, 60, 1, 1]} />
          <primitive object={boardMaterial.clone()} />
        </mesh>
        <SparkCircuit />
        {/* Skills quadrant (top-left) */}
        <mesh receiveShadow position={[-16, -0.31, -16]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[22, 22, 1, 1]} />
          <meshStandardMaterial
            color="#021627"
            emissive="#35f8ff"
            emissiveIntensity={0.5}
            metalness={0.55}
            roughness={0.28}
          />
        </mesh>
        {/* Technologies / Projects quadrant (top-right) */}
        <mesh receiveShadow position={[16, -0.31, -16]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[22, 22, 1, 1]} />
          <meshStandardMaterial
            color="#2a0320"
            emissive="#ff1ecd"
            emissiveIntensity={0.55}
            metalness={0.55}
            roughness={0.28}
          />
        </mesh>
        {/* Contact quadrant (bottom-left) */}
        <mesh receiveShadow position={[-16, -0.31, 16]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[22, 22, 1, 1]} />
          <meshStandardMaterial
            color="#062116"
            emissive="#a6ff3b"
            emissiveIntensity={0.5}
            metalness={0.55}
            roughness={0.28}
          />
        </mesh>
        {/* About-me quadrant (bottom-right) base */}
        <mesh receiveShadow position={[16, -0.31, 16]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[22, 22, 1, 1]} />
          <meshStandardMaterial
            color="#1b1536"
            emissive="#b197ff"
            emissiveIntensity={0.5}
            metalness={0.55}
            roughness={0.28}
          />
        </mesh>
        {/* Algeria flag overlay across the About-me square surface */}
        <mesh receiveShadow position={[16, -0.305, 16]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[22, 22, 1, 1]} />
          <meshBasicMaterial map={dzFlagTexture} toneMapped={false} />
        </mesh>
      </RigidBody>
      <RigidBody type="fixed">
        <CuboidCollider args={[30, 0.2, 30]} position={[0, -0.4, 0]} />
      </RigidBody>
      <Text
        position={[-16, 0.01, -5]}
        rotation-x={-Math.PI / 2}
        fontSize={0.8}
        color="#9ae6ff"
        anchorX="center"
        anchorY="middle"
      >
        Skills
      </Text>
      <Text
        position={[16, 0.01, -5]}
        rotation-x={-Math.PI / 2}
        fontSize={0.8}
        color="#ffb3e5"
        anchorX="center"
        anchorY="middle"
      >
        Technologies & Projects
      </Text>
      <Text
        position={[-16, 0.01, 5]}
        rotation-x={-Math.PI / 2}
        fontSize={0.8}
        color="#c6ffb3"
        anchorX="center"
        anchorY="middle"
      >
        Contact
      </Text>
      <Text
        position={[16, 0.01, 5]}
        rotation-x={-Math.PI / 2}
        fontSize={0.8}
        color="#e3d2ff"
        anchorX="center"
        anchorY="middle"
      >
        About Me
      </Text>
      {/* About-me descriptive lines on the platform */}
      <Text
        position={[16, 0.01, 10]}
        rotation-x={-Math.PI / 2}
        fontSize={0.55}
        color="#fdf5ff"
        anchorX="center"
        anchorY="middle"
      >
        Chafaa Mohamed Amine · 23 · 🇩🇿 Algeria
      </Text>
      <Text
        position={[16, 0.01, 12]}
        rotation-x={-Math.PI / 2}
        fontSize={0.42}
        color="#f5e9ff"
        anchorX="center"
        anchorY="middle"
        maxWidth={16}
      >
        Passionate software engineer with strong problem-solving skills and a high level of commitment.
      </Text>
      <Text
        position={[16, 0.01, 14]}
        rotation-x={-Math.PI / 2}
        fontSize={0.4}
        color="#e3d2ff"
        anchorX="center"
        anchorY="middle"
        maxWidth={18}
      >
        Experienced in AI, mobile, and 3D technologies, focused on building reliable, immersive products.
      </Text>
      {/* Algeria flag badge rendered as HTML so the emoji is always visible */}
      <Html
        position={[16, 0.4, 8]}
        distanceFactor={18}
        transform
        className="pointer-events-none"
      >
        <div className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-slate-950/80 px-3 py-1 text-xs text-slate-100 shadow-[0_0_18px_rgba(177,151,255,0.45)]">
          <span className="text-base">🇩🇿</span>
          <span className="font-medium">Algeria</span>
        </div>
      </Html>
    </group>
  )
}

function SparkCircuit() {
  return (
    <group position={[0, -0.3, 0]} rotation-x={-Math.PI / 2}>
      <mesh>
        <ringGeometry args={[26, 26.8, 120]} />
        <primitive object={traceMaterial.clone()} />
      </mesh>
      <mesh rotation-z={Math.PI / 6}>
        <planeGeometry args={[1.6, 42]} />
        <primitive object={traceMaterial.clone()} />
      </mesh>
      <mesh rotation-z={-Math.PI / 6}>
        <planeGeometry args={[1.6, 42]} />
        <primitive object={traceMaterial.clone()} />
      </mesh>
      <mesh rotation-z={Math.PI / 2}>
        <planeGeometry args={[1.6, 52]} />
        <primitive object={traceMaterial.clone()} />
      </mesh>
    </group>
  )
}



function ProjectPortal({ project }) {
  const setActiveOverlay = useExperienceStore((state) => state.setActiveOverlay)
  const registerNodeVisit = useExperienceStore((state) => state.registerNodeVisit)
  const setFocusTarget = useExperienceStore((state) => state.setFocusTarget)
  const focusTarget = useExperienceStore((state) => state.focusTarget)
  const isFocused = focusTarget?.type === 'project' && focusTarget?.id === project.id

  const handleEnter = () => {
    registerNodeVisit(project.id)
  }

  const handleClick = () => {
    setActiveOverlay({ type: 'project', id: project.id })
    setFocusTarget(null)
  }

  const handleSensorEnter = () => {
    setFocusTarget({ type: 'project', id: project.id, label: project.title })
  }

  const handleSensorExit = () => {
    if (focusTarget?.type === 'project' && focusTarget?.id === project.id) {
      setFocusTarget(null)
    }
  }

  return (
    <group position={project.position}>
      <RigidBody type="fixed" colliders={false}>
        <mesh
          receiveShadow
          castShadow
          onPointerEnter={handleEnter}
          onClick={handleClick}
          onPointerDown={handleClick}
        >
          <cylinderGeometry args={[1.1, 1.1, 0.4, 32]} />
          <meshStandardMaterial
            color="#091a3d"
            metalness={0.8}
            roughness={0.15}
            emissive="#102a5c"
            emissiveIntensity={0.5}
          />
        </mesh>
        <BallCollider
          args={[2.4]}
          sensor
          onIntersectionEnter={handleSensorEnter}
          onIntersectionExit={handleSensorExit}
        />
      </RigidBody>

      <Float speed={2} floatIntensity={1.8}>
        <mesh castShadow position={[0, 1.6, 0]}>
          <torusGeometry args={[1.2, 0.07, 16, 40]} />
          <meshStandardMaterial
            color="#35f8ff"
            emissive="#35f8ff"
            emissiveIntensity={0.7}
            metalness={0.4}
            roughness={0.25}
          />
        </mesh>
        <Text
          position={[0, 1.9, 0]}
          fontSize={0.42}
          color="#e4f7ff"
          anchorX="center"
          anchorY="middle"
          maxWidth={2.4}
        >
          {project.title}
        </Text>
        {isFocused && (
          <Html
            center
            position={[0, 3, 0]}
            transform
            distanceFactor={9}
            className="pointer-events-auto"
          >
            <div className="glass-card hud-outline w-80 max-w-xs rounded-3xl p-5 text-left text-sm text-slate-100">
              <p className="text-[10px] uppercase tracking-[0.35em] text-aurora-cyan/70">Project Focus</p>
              <p className="mt-1 font-display text-lg text-white leading-snug">{project.highlight}</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-200/80 line-clamp-4">{project.summary}</p>

              <div className="mt-3 border-t border-white/10 pt-3">
                <p className="text-[10px] uppercase tracking-[0.3em] text-aurora-cyan/70">Technologies</p>
                <div className="mt-2 grid grid-cols-2 gap-2 text-[11px] text-slate-200/80">
                  {project.tech.map((tech) => {
                    const logo = getLogoSrc(tech)
                    return (
                      <div
                        key={tech}
                        className="flex items-center gap-2 rounded-2xl border border-aurora-cyan/25 bg-slate-950/70 px-2 py-1"
                      >
                        <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-slate-900/80">
                          <img src={logo} alt={tech} className="h-5 w-5 object-contain" />
                        </div>
                        <span className="truncate">{tech}</span>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="mt-3 text-[11px] text-aurora-cyan/90">
                Press <kbd className="rounded bg-slate-800 px-1">E</kbd> or tap to open full exhibit
              </div>
            </div>
          </Html>
        )}
      </Float>
    </group>
  )
}

ProjectPortal.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    summary: PropTypes.string.isRequired,
    highlight: PropTypes.string.isRequired,
    tech: PropTypes.arrayOf(PropTypes.string).isRequired,
    position: PropTypes.arrayOf(PropTypes.number).isRequired,
  }).isRequired,
}

function SkillConstellation({ skills }) {
  return (
    <group>
      {skills.map((skill, index) => {
        const angle = (index / skills.length) * Math.PI * 2
        const radius = 9.5
        const centerX = -16
        const centerZ = -16
        const x = centerX + Math.cos(angle) * radius
        const z = centerZ + Math.sin(angle) * radius
        return <SkillTotem key={skill.id} skill={skill} position={[x, 0, z]} />
      })}
    </group>
  )
}

SkillConstellation.propTypes = {
  skills: PropTypes.arrayOf(PropTypes.object).isRequired,
}

function SkillTotem({ skill, position }) {
  const registerNodeVisit = useExperienceStore((state) => state.registerNodeVisit)
  const setActiveOverlay = useExperienceStore((state) => state.setActiveOverlay)
  const setFocusTarget = useExperienceStore((state) => state.setFocusTarget)
  const focusTarget = useExperienceStore((state) => state.focusTarget)
  const logoSrc = getLogoSrc(skill.label)

  const handleEnter = () => registerNodeVisit(skill.id)
  const handleClick = () => setActiveOverlay({ type: 'skill', id: skill.id })
  

  const handleSensorEnter = () => {
    setFocusTarget({ type: 'skill', id: skill.id, label: skill.label })
  }

  const handleSensorExit = () => {
    if (focusTarget?.type === 'skill' && focusTarget?.id === skill.id) {
      setFocusTarget(null)
    }
  }

  return (
    <group position={position}>
      <RigidBody type="fixed" colliders={false}>
        <mesh
          receiveShadow
          castShadow
          position={[0, 0.3, 0]}
          onPointerEnter={handleEnter}
          onPointerDown={() => {
            setActiveOverlay({ type: 'skill', id: skill.id })
            setFocusTarget(null)
          }}
          onClick={() => {
            setActiveOverlay({ type: 'skill', id: skill.id })
            setFocusTarget(null)
          }}
        >
          <boxGeometry args={[0.9, 0.6, 0.9]} />
          <meshStandardMaterial
            color="#050d24"
            metalness={0.6}
            roughness={0.25}
            emissive={skill.glowColor}
            emissiveIntensity={0.35}
          />
        </mesh>
        <BallCollider
          args={[2.1]}
          sensor
          onIntersectionEnter={handleSensorEnter}
          onIntersectionExit={handleSensorExit}
        />
      </RigidBody>
      <Text
        position={[0, 1.1, 0]}
        fontSize={0.28}
        color="#e4f7ff"
        anchorX="center"
        anchorY="middle"
      >
        {skill.label}
      </Text>
      <Float floatIntensity={1.4} speed={2.1}>
        {focusTarget?.type === 'skill' && focusTarget?.id === skill.id && (
          <Html
            position={[0, 2, 0]}
            transform
            distanceFactor={12}
            className="pointer-events-none"
          >
            <div className="flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-slate-950/75 px-7 py-5 shadow-[0_0_25px_rgba(53,248,255,0.3)]">
              <img src={logoSrc} alt={skill.label} className="h-16 w-16 object-contain drop-shadow-[0_0_14px_rgba(53,248,255,0.55)]" />
              <span className="font-display text-base text-white">{skill.label}</span>
            </div>
          </Html>
        )}
      </Float>
    </group>
  )
}

SkillTotem.propTypes = {
  skill: PropTypes.shape({
    id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    glowColor: PropTypes.string.isRequired,
  }).isRequired,
  position: PropTypes.arrayOf(PropTypes.number).isRequired,
}

function ContactBeacon({ contact, position }) {
  const setActiveOverlay = useExperienceStore((state) => state.setActiveOverlay)
  const registerNodeVisit = useExperienceStore((state) => state.registerNodeVisit)
  const setFocusTarget = useExperienceStore((state) => state.setFocusTarget)
  const focusTarget = useExperienceStore((state) => state.focusTarget)
  const isFocused = focusTarget?.type === 'contact'

  const handleClick = () => {
    setActiveOverlay({ type: 'contact' })
    setFocusTarget(null)
  }
  const handleEnter = () => registerNodeVisit('contact')

  const handleSensorEnter = () => {
    setFocusTarget({ type: 'contact', id: 'contact', label: 'Contact Nexus' })
  }

  const handleSensorExit = () => {
    if (focusTarget?.type === 'contact') {
      setFocusTarget(null)
    }
  }

  return (
    <group position={position}>
      <RigidBody type="fixed" colliders={false}>
        <mesh
          onPointerDown={handleClick}
          onClick={handleClick}
          onPointerEnter={handleEnter}
          castShadow
          receiveShadow
        >
          <cylinderGeometry args={[1.4, 1.4, 0.5, 40]} />
          <meshStandardMaterial
            color="#071229"
            metalness={0.7}
            roughness={0.2}
            emissive="#1f62ff"
            emissiveIntensity={0.4}
          />
        </mesh>
        <BallCollider
          args={[2.8]}
          sensor
          onIntersectionEnter={handleSensorEnter}
          onIntersectionExit={handleSensorExit}
        />
      </RigidBody>
      <Float floatIntensity={2.6} speed={1.6}>
        <mesh castShadow position={[0, 2.2, 0]}>
          <dodecahedronGeometry args={[0.9, 0]} />
          <meshStandardMaterial
            color="#ff1ecd"
            emissive="#ff1ecd"
            emissiveIntensity={0.65}
            metalness={0.5}
            roughness={0.2}
          />
        </mesh>
        <Text position={[0, 2.9, 0]} fontSize={0.5} color="#fdf5ff" anchorX="center" anchorY="middle">
          Contact Nexus
        </Text>
        {isFocused && (
          <Html
            position={[0, 1.2, 0]}
            transform
            distanceFactor={10}
            className="pointer-events-auto"
          >
            <div className="glass-card hud-outline w-72 p-5 text-left text-sm">
              <p className="text-xs uppercase text-aurora-cyan/70" style={{ letterSpacing: '0.4em' }}>Access Codes</p>
              <p className="mt-2 font-display text-xl text-white">{contact.name}</p>
              <dl className="mt-3 space-y-1 text-slate-100/85">
                <div className="flex justify-between text-xs">
                  <dt>Email</dt>
                  <dd>{contact.email}</dd>
                </div>
                <div className="flex justify-between text-xs">
                  <dt>Phone</dt>
                  <dd>{contact.phone}</dd>
                </div>
                <div className="flex justify-between text-xs">
                  <dt>Location</dt>
                  <dd>{contact.country}</dd>
                </div>
              </dl>
              <p className="mt-3 text-xs text-aurora-magenta/90">Tap / Press E to initiate connection</p>
            </div>
          </Html>
        )}
      </Float>
    </group>
  )
}

ContactBeacon.propTypes = {
  contact: PropTypes.object.isRequired,
  position: PropTypes.arrayOf(PropTypes.number).isRequired,
}

function AmbientEffects() {
  return (
    <group>
      <Sparkles
        count={600}
        scale={[28, 6, 28]}
        speed={0.5}
        size={1.4}
        color="#35f8ff"
      />
      <pointLight position={[0, 6, 0]} intensity={0.3} color="#35f8ff" />
    </group>
  )
}

function FunObstacles() {
  const randomCubes = useMemo(() => {
    const cubes = []
    const count = 14
    for (let i = 0; i < count; i += 1) {
      const x = (Math.random() - 0.5) * 40
      const z = (Math.random() - 0.5) * 40
      // keep mostly on the main board area
      cubes.push([Math.max(-18, Math.min(18, x)), 0.45, Math.max(-18, Math.min(18, z))])
    }
    return cubes
  }, [])

  return (
    <group>
      {/* Cluster of small interactive objects spread around the board */}
      {/* Skills quadrant area */}
      <RigidBody type="dynamic" mass={0.4} colliders={false} position={[-12, 0.5, -12]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.1, 1.1, 1.1]} />
          <meshStandardMaterial color="#1f3b7b" metalness={0.7} roughness={0.3} emissive="#35f8ff" emissiveIntensity={0.5} />
        </mesh>
        <CuboidCollider args={[0.55, 0.55, 0.55]} />
      </RigidBody>
      <RigidBody type="dynamic" mass={0.35} colliders={false} position={[-14, 0.45, -10]}>
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[0.7, 24, 24]} />
          <meshStandardMaterial color="#122547" metalness={0.6} roughness={0.3} emissive="#35f8ff" emissiveIntensity={0.4} />
        </mesh>
        <BallCollider args={[0.7]} />
      </RigidBody>

      {/* Projects quadrant area */}
      <RigidBody type="dynamic" mass={0.45} colliders={false} position={[12, 0.55, -12]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.8, 0.8, 1.1, 18]} />
          <meshStandardMaterial color="#3a042a" metalness={0.7} roughness={0.28} emissive="#ff1ecd" emissiveIntensity={0.5} />
        </mesh>
        <BallCollider args={[0.9]} />
      </RigidBody>
      <RigidBody type="dynamic" mass={0.4} colliders={false} position={[14, 0.5, -14]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.2, 0.9, 1.2]} />
          <meshStandardMaterial color="#4c0535" metalness={0.6} roughness={0.3} emissive="#ff1ecd" emissiveIntensity={0.45} />
        </mesh>
        <CuboidCollider args={[0.6, 0.45, 0.6]} />
      </RigidBody>

      {/* Contact quadrant area */}
      <RigidBody type="dynamic" mass={0.35} colliders={false} position={[-12, 0.45, 12]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.7, 0.7, 1.0, 18]} />
          <meshStandardMaterial color="#0d2a18" metalness={0.55} roughness={0.3} emissive="#a6ff3b" emissiveIntensity={0.6} />
        </mesh>
        <BallCollider args={[0.75]} />
      </RigidBody>
      <RigidBody type="dynamic" mass={0.3} colliders={false} position={[-14, 0.4, 14]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.9, 0.9, 0.9]} />
          <meshStandardMaterial color="#104226" metalness={0.55} roughness={0.32} emissive="#a6ff3b" emissiveIntensity={0.5} />
        </mesh>
        <CuboidCollider args={[0.45, 0.45, 0.45]} />
      </RigidBody>

      {/* About-me quadrant area */}
      <RigidBody type="dynamic" mass={0.4} colliders={false} position={[12, 0.5, 12]}>
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[0.75, 24, 24]} />
          <meshStandardMaterial color="#241a4c" metalness={0.6} roughness={0.3} emissive="#b197ff" emissiveIntensity={0.55} />
        </mesh>
        <BallCollider args={[0.75]} />
      </RigidBody>
      <RigidBody type="dynamic" mass={0.35} colliders={false} position={[14, 0.45, 14]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.0, 0.8, 1.0]} />
          <meshStandardMaterial color="#392666" metalness={0.6} roughness={0.3} emissive="#b197ff" emissiveIntensity={0.5} />
        </mesh>
        <CuboidCollider args={[0.5, 0.4, 0.5]} />
      </RigidBody>

      {/* Central playful objects */}
      <RigidBody type="dynamic" mass={0.5} colliders={false} position={[2, 0.6, 2]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.3, 1.3, 1.3]} />
          <meshStandardMaterial color="#051b34" metalness={0.65} roughness={0.3} emissive="#35f8ff" emissiveIntensity={0.6} />
        </mesh>
        <CuboidCollider args={[0.65, 0.65, 0.65]} />
      </RigidBody>
      <RigidBody type="dynamic" mass={0.45} colliders={false} position={[-2, 0.55, -2]}>
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[0.85, 24, 24]} />
          <meshStandardMaterial color="#081c3e" metalness={0.65} roughness={0.3} emissive="#35f8ff" emissiveIntensity={0.55} />
        </mesh>
        <BallCollider args={[0.85]} />
      </RigidBody>

      {/* Random small cubes scattered across the platform */}
      {randomCubes.map(([x, y, z], index) => (
        <RigidBody key={index} type="dynamic" mass={0.25} colliders={false} position={[x, y, z]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.7, 0.7, 0.7]} />
            <meshStandardMaterial
              color="#071525"
              metalness={0.6}
              roughness={0.32}
              emissive="#35f8ff"
              emissiveIntensity={0.4}
            />
          </mesh>
          <CuboidCollider args={[0.35, 0.35, 0.35]} />
        </RigidBody>
      ))}

      {/* Spinning bar near center */}
      <SpinningBar position={[0, 0.8, 8]} />
    </group>
  )
}

function SpinningBar({ position }) {
  const barRef = useRef(null)

  useFrame((_, delta) => {
    if (!barRef.current) return
    barRef.current.rotation.y += delta * 1.2
  })

  return (
    <RigidBody type="fixed" colliders={false} position={position}>
      <mesh ref={barRef} castShadow receiveShadow>
        <boxGeometry args={[4, 0.2, 0.4]} />
        <meshStandardMaterial
          color="#ff8fe0"
          emissive="#ff1ecd"
          emissiveIntensity={0.7}
          metalness={0.6}
          roughness={0.25}
        />
      </mesh>
      <CuboidCollider args={[2, 0.2, 0.4]} />
    </RigidBody>
  )
}

SpinningBar.propTypes = {
  position: PropTypes.arrayOf(PropTypes.number).isRequired,
}

function ObjectRain() {
  const drops = useMemo(
    () => [
      [-4, 8, 0],
      [4, 9, 2],
      [0, 10, -3],
      [2, 11, -1],
      [-3, 9.5, 3],
    ],
    []
  )

  return (
    <group>
      {drops.map((pos, index) => (
        <RigidBody key={index} type="dynamic" mass={0.2} colliders={false} position={pos} linearDamping={0.1}>
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[0.4, 16, 16]} />
            <meshStandardMaterial
              color="#35f8ff"
              emissive="#35f8ff"
              emissiveIntensity={0.8}
              metalness={0.5}
              roughness={0.25}
            />
          </mesh>
          <BallCollider args={[0.4]} />
        </RigidBody>
      ))}
    </group>
  )
}

ObjectRain.propTypes = {}

function GoalPillar({ position }) {
  const setActiveOverlay = useExperienceStore((state) => state.setActiveOverlay)
  const registerNodeVisit = useExperienceStore((state) => state.registerNodeVisit)

  const handleGoalEnter = () => {
    registerNodeVisit('goal-pillar')
    setActiveOverlay({ type: 'goal', id: 'object' })
  }

  return (
    <group position={position}>
      {/* Floor plate in front of the goal */}
      <RigidBody type="fixed" colliders={false}>
        <mesh receiveShadow castShadow position={[0, 0.05, -3]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[6, 4, 1, 1]} />
          <meshStandardMaterial
            color="#050b24"
            emissive="#35f8ff"
            emissiveIntensity={0.4}
            metalness={0.5}
            roughness={0.25}
          />
        </mesh>
      </RigidBody>

      {/* Football-style goal frame */}
      <RigidBody type="fixed" colliders={false}>
        {/* Crossbar */}
        <mesh position={[0, 2, -4]} castShadow>
          <boxGeometry args={[4.5, 0.15, 0.25]} />
          <meshStandardMaterial
            color="#f5f5f5"
            metalness={0.5}
            roughness={0.2}
            emissive="#35f8ff"
            emissiveIntensity={0.4}
          />
        </mesh>
        {/* Left post */}
        <mesh position={[-2.25, 1, -4]} castShadow>
          <boxGeometry args={[0.18, 2, 0.25]} />
          <meshStandardMaterial color="#f5f5f5" metalness={0.5} roughness={0.2} emissive="#35f8ff" emissiveIntensity={0.4} />
        </mesh>
        {/* Right post */}
        <mesh position={[2.25, 1, -4]} castShadow>
          <boxGeometry args={[0.18, 2, 0.25]} />
          <meshStandardMaterial color="#f5f5f5" metalness={0.5} roughness={0.2} emissive="#35f8ff" emissiveIntensity={0.4} />
        </mesh>
        {/* Net hint */}
        <mesh position={[0, 1, -4.6]} castShadow>
          <planeGeometry args={[4.3, 2]} />
          <meshStandardMaterial color="#1a2750" transparent opacity={0.55} />
        </mesh>
        <CuboidCollider
          args={[2.2, 1.0, 0.5]}
          position={[0, 1, -4.4]}
          sensor
          onIntersectionEnter={handleGoalEnter}
        />
      </RigidBody>

      <Float floatIntensity={1.4} speed={2.2}>
        <Text position={[0, 3.2, -4]} fontSize={0.5} color="#fdf5ff" anchorX="center" anchorY="middle">
          Goal
        </Text>
      </Float>
    </group>
  )
}

GoalPillar.propTypes = {
  position: PropTypes.arrayOf(PropTypes.number).isRequired,
}
