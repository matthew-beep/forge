import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js'
import * as THREE from 'three'

export function parseSTLFile(file: File): Promise<THREE.BufferGeometry> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const loader = new STLLoader()
      const geometry = loader.parse(e.target!.result as ArrayBuffer)
      geometry.computeBoundingBox()
      geometry.center()
      geometry.computeBoundingBox()
      resolve(geometry)
    }
    reader.onerror = reject
    reader.readAsArrayBuffer(file)
  })
}

export function computeDisplayScale(geometry: THREE.BufferGeometry): number {
  const box = geometry.boundingBox!
  const maxDim = Math.max(
    box.max.x - box.min.x,
    box.max.y - box.min.y,
    box.max.z - box.min.z,
  )
  return 1.5 / maxDim
}

export function getBoundingBoxMM(geometry: THREE.BufferGeometry) {
  const box = geometry.boundingBox!
  return {
    width: Math.round(box.max.x - box.min.x),
    height: Math.round(box.max.y - box.min.y),
    depth: Math.round(box.max.z - box.min.z),
  }
}
