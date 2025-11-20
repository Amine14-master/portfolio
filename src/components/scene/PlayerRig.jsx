import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { CapsuleCollider, RigidBody } from '@react-three/rapier'
import { useKeyboardControls } from '@react-three/drei'
import * as THREE from 'three'
import { useExperienceStore } from '../../stores/useExperienceStore.js'

const MOVEMENT_SPEED = 11
const AIR_CONTROL = 0.6
const JUMP_FORCE = 4.5
const ROTATION_SPEED = 2.2
const RESPAWN_POSITION = new THREE.Vector3(0, 1.6, 6)
const PLATFORM_BOUND = 28
const FALL_THRESHOLD = -2
const RESPAWN_DELAY_MS = 1000

export function PlayerRig() {
  const bodyRef = useRef(null)
  const { camera } = useThree()
  const [, getKeys] = useKeyboardControls()
  const movementVector = useRef(new THREE.Vector3())
  const smoothCameraTarget = useRef(new THREE.Vector3(0, 1.8, 0))
  const lastCameraDirection = useRef(new THREE.Vector3(0, 0, 1))
  const facingAngleRef = useRef(0)
  const respawnTimeout = useRef(null)
  const avatarRef = useRef(null)
  const analog = useExperienceStore((state) => state.player.movement2D)
  const setInputScheme = useExperienceStore((state) => state.setInputScheme)
  const triggerInteraction = useExperienceStore((state) => state.triggerInteraction)
  const focusTarget = useExperienceStore((state) => state.focusTarget)
  const activeOverlay = useExperienceStore((state) => state.activeOverlay)
  const interactPressed = useRef(false)

  useEffect(() => {
    const handlePointerDown = () => setInputScheme('mouse')
    window.addEventListener('pointerdown', handlePointerDown)
    return () => window.removeEventListener('pointerdown', handlePointerDown)
  }, [setInputScheme])

  const direction = useMemo(() => new THREE.Vector3(), [])
  const headingVector = useMemo(() => new THREE.Vector3(), [])
  const cameraDirectionTarget = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, delta) => {
    const body = bodyRef.current
    if (!body) return

    const keys = getKeys()
    const analogInput = analog || { x: 0, z: 0, magnitude: 0 }

    const forward = keys.forward ? 1 : 0
    const backward = keys.backward ? 1 : 0
    const left = keys.left ? 1 : 0
    const right = keys.right ? 1 : 0

    direction.set(0, 0, 0)
    let moveIntensity = 0
    let isMovingBackward = false
    const analogActive = analogInput.magnitude > 0.05

    if (analogActive) {
      direction.set(analogInput.x, 0, analogInput.z)
      moveIntensity = Math.min(analogInput.magnitude, 1)
      if (direction.lengthSq() > 0.0001) {
        direction.normalize()
        facingAngleRef.current = Math.atan2(direction.x, direction.z)
      }
    } else {
      const rotateInput = right - left
      if (rotateInput !== 0) {
        facingAngleRef.current -= rotateInput * ROTATION_SPEED * delta
      }

      const moveInput = forward - backward
      if (moveInput !== 0) {
        isMovingBackward = moveInput < 0
        direction.set(
          Math.sin(facingAngleRef.current),
          0,
          Math.cos(facingAngleRef.current)
        )
        if (isMovingBackward) {
          direction.multiplyScalar(-1)
        }
        moveIntensity = 1
      }
    }

    const hasMovementInput = moveIntensity > 0

    const velocity = body.linvel()

    // If a UI overlay is open, freeze horizontal movement so arrows can be used for navigation
    if (activeOverlay) {
      body.setLinvel({ x: 0, y: velocity.y, z: 0 }, true)
      return
    }
    const moveSpeed = velocity.y === 0 ? MOVEMENT_SPEED : MOVEMENT_SPEED * AIR_CONTROL
    movementVector.current
      .copy(direction)
      .multiplyScalar(moveIntensity * moveSpeed)

    body.setLinvel({
      x: movementVector.current.x,
      y: velocity.y,
      z: movementVector.current.z,
    }, true)

    if (hasMovementInput) {
      const worldDirection = direction.clone()
      worldDirection.y = 0
      if (worldDirection.lengthSq() > 0.0001) {
        worldDirection.normalize()
        if (analogActive) {
          lastCameraDirection.current.copy(worldDirection)
        }
      }
    }

    headingVector
      .set(
        Math.sin(facingAngleRef.current),
        0,
        Math.cos(facingAngleRef.current)
      )
      .normalize()

    const wantsReverseView = !analogActive && isMovingBackward
    cameraDirectionTarget.copy(headingVector)
    if (wantsReverseView) {
      cameraDirectionTarget.multiplyScalar(-1)
    }
    lastCameraDirection.current.lerp(cameraDirectionTarget, 0.15)

    if (avatarRef.current) {
      avatarRef.current.rotation.set(0, facingAngleRef.current, 0)
    }

    if ((keys.jump || analogInput.magnitude > 0.6) && Math.abs(velocity.y) < 0.05) {
      body.applyImpulse({ x: 0, y: JUMP_FORCE, z: 0 }, true)
    }

    const wantsToInteract = keys.interact && focusTarget
    if (wantsToInteract && !interactPressed.current) {
      triggerInteraction()
      interactPressed.current = true
    }

    if (!keys.interact) {
      interactPressed.current = false
    }

    const bodyTranslation = body.translation()
    smoothCameraTarget.current.lerp(
      new THREE.Vector3(bodyTranslation.x, bodyTranslation.y, bodyTranslation.z),
      delta * 5
    )

    const desiredCameraPosition = new THREE.Vector3(
      smoothCameraTarget.current.x - lastCameraDirection.current.x * 18,
      smoothCameraTarget.current.y + 8,
      smoothCameraTarget.current.z - lastCameraDirection.current.z * 18
    )

    camera.position.lerp(desiredCameraPosition, 0.08)
    camera.lookAt(
      smoothCameraTarget.current.x,
      smoothCameraTarget.current.y + 1.3,
      smoothCameraTarget.current.z
    )

    const isOffPlatform =
      Math.abs(bodyTranslation.x) > PLATFORM_BOUND ||
      Math.abs(bodyTranslation.z) > PLATFORM_BOUND ||
      bodyTranslation.y < FALL_THRESHOLD

    if (isOffPlatform) {
      if (!respawnTimeout.current) {
        respawnTimeout.current = setTimeout(() => {
          const bodyHandle = bodyRef.current
          if (!bodyHandle) return
          bodyHandle.setTranslation({
            x: RESPAWN_POSITION.x,
            y: RESPAWN_POSITION.y,
            z: RESPAWN_POSITION.z,
          }, true)
          bodyHandle.setLinvel({ x: 0, y: 0, z: 0 }, true)
          smoothCameraTarget.current.copy(RESPAWN_POSITION)
          lastCameraDirection.current.set(0, 0, 1)
          facingAngleRef.current = 0
          if (avatarRef.current) {
            avatarRef.current.rotation.set(0, 0, 0)
          }
          respawnTimeout.current = null
        }, RESPAWN_DELAY_MS)
      }
    } else if (respawnTimeout.current) {
      clearTimeout(respawnTimeout.current)
      respawnTimeout.current = null
    }
  })

  useEffect(() => {
    return () => {
      if (respawnTimeout.current) {
        clearTimeout(respawnTimeout.current)
        respawnTimeout.current = null
      }
    }
  }, [])

  return (
    <RigidBody
      ref={bodyRef}
      colliders={false}
      mass={1}
      type="dynamic"
      enabledRotations={[false, false, false]}
      position={[0, 1.6, 6]}
      linearDamping={0.6}
      friction={1}
      restitution={0.05}
    >
      <CapsuleCollider args={[0.5, 0.4]} position={[0, 0.5, 0]} />
      <group ref={avatarRef}>
        <mesh castShadow position={[0, 0.4, 0]}>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshStandardMaterial color="#35f8ff" emissive="#35f8ff" emissiveIntensity={0.6} metalness={0.4} roughness={0.25} />
        </mesh>
      </group>
    </RigidBody>
  )
}
