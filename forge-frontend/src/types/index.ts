import type * as THREE from 'three'

export interface ForgeModel {
  id: string
  name: string
  geometry: THREE.BufferGeometry
  position: [number, number, number]
  rotation: [number, number, number]
  scale: number
  color: string
  originalFilename: string
  boundingBox: {
    width: number
    height: number
    depth: number
  }
  importedAt: Date
}
