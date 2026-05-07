import { useEffect } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'

function Workbench({ position }: { position: [number, number, number] }) {
  const [x, , z] = position
  return (
    <group position={[x, 0, z]}>
      {/* Top surface — surface sits at y = 1.18 */}
      <mesh position={[0, 1.105, 0]} castShadow receiveShadow>
        <boxGeometry args={[3, 0.15, 1.2]} />
        <meshStandardMaterial color="#3d2b1a" roughness={0.8} metalness={0.1} />
      </mesh>
      {/* Legs */}
      {([-1.35, 1.35] as number[]).flatMap(lx =>
        ([-0.5, 0.5] as number[]).map(lz => (
          <mesh key={`${lx}-${lz}`} position={[lx, 0.515, lz]} castShadow>
            <boxGeometry args={[0.1, 1.03, 0.1]} />
            <meshStandardMaterial color="#1a1a2a" metalness={0.5} roughness={0.5} />
          </mesh>
        ))
      )}
    </group>
  )
}

function Shelf({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} receiveShadow>
      <boxGeometry args={[4, 0.08, 0.5]} />
      <meshStandardMaterial color="#2a1f12" roughness={0.9} metalness={0.1} />
    </mesh>
  )
}

export function Environment() {
  const { scene } = useThree()

  useEffect(() => {
    scene.fog = new THREE.FogExp2(0x080c14, 0.035)
    return () => { scene.fog = null }
  }, [scene])

  return (
    <>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#0d1220" roughness={0.8} metalness={0.2} />
      </mesh>

      {/* Grid */}
      <gridHelper args={[40, 40, 0x1a2840, 0x1a2840]} />

      {/* Workbenches */}
      <Workbench position={[-3, 0, -3]} />
      <Workbench position={[3, 0, -3]} />

      {/* Wall shelves */}
      <Shelf position={[-6, 3, -9]} />
      <Shelf position={[-6, 5, -9]} />
      <Shelf position={[6, 3, -9]} />
      <Shelf position={[6, 5, -9]} />

      {/* Lighting */}
      <ambientLight color="#1a2040" intensity={1} />
      <directionalLight
        color="#4060a0"
        intensity={2}
        position={[10, 20, 10]}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight color="#4080ff" intensity={3} distance={15} position={[-5, 8, 0]} />
      <pointLight color="#ff8040" intensity={2} distance={10} position={[5, 6, -5]} />
    </>
  )
}
