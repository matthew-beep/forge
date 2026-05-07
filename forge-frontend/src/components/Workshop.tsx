import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { Environment } from './Environment'
import { ImportedModel } from './ImportedModel'
import { useSceneStore } from '../store/sceneStore'

export function Workshop() {
  const models = useSceneStore(state => state.models)
  const selectModel = useSceneStore(state => state.selectModel)

  return (
    <Canvas
      style={{ position: 'fixed', inset: 0 }}
      camera={{ position: [0, 8, 16], fov: 60 }}
      shadows
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      onPointerMissed={() => selectModel(null)}
    >
      <Suspense fallback={null}>
        <Environment />
        {models.map(model => (
          <ImportedModel key={model.id} model={model} />
        ))}
      </Suspense>
      <OrbitControls
        target={[0, 1, 0]}
        maxPolarAngle={Math.PI / 2.2}
        minDistance={3}
        maxDistance={25}
      />
    </Canvas>
  )
}
