import { useRef, useEffect, useState } from 'react'
import * as THREE from 'three'
import type { ForgeModel } from '../types'
import { useSceneStore } from '../store/sceneStore'

interface Props {
  model: ForgeModel
}

export function ImportedModel({ model }: Props) {
  const meshRef = useRef<THREE.Mesh>(null)
  const selectedId = useSceneStore(state => state.selectedId)
  const selectModel = useSceneStore(state => state.selectModel)
  const [hovered, setHovered] = useState(false)
  const isSelected = selectedId === model.id

  useEffect(() => () => model.geometry.dispose(), [model.geometry])

  // scaledHalfHeight: distance from model center to its bottom, in scene units
  const scaledHalfHeight = model.scale * model.boundingBox.height / 2
  // Pedestal sits on the workbench surface (y=1.18), model.position.y = 1.18 + scaledHalfHeight
  const pedestalY = 0.04 - scaledHalfHeight

  return (
    <group position={model.position}>
      {/* Pedestal base */}
      <mesh position={[0, pedestalY, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.08, 32]} />
        <meshStandardMaterial color="#1a2030" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Model mesh */}
      <mesh
        ref={meshRef}
        geometry={model.geometry}
        rotation={model.rotation as unknown as THREE.Euler}
        scale={model.scale}
        castShadow
        onClick={(e) => { e.stopPropagation(); selectModel(model.id) }}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto' }}
      >
        <meshStandardMaterial
          color={model.color}
          emissive={isSelected ? '#1a3a6a' : hovered ? '#0d1a35' : '#000000'}
          roughness={0.6}
          metalness={0.2}
        />
      </mesh>
    </group>
  )
}
