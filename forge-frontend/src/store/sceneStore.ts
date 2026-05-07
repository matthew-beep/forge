import { create } from 'zustand'
import type { ForgeModel } from '../types'
import { parseSTLFile, computeDisplayScale, getBoundingBoxMM } from '../hooks/useSTLImport'

const MODEL_COLORS = [
  '#607090', '#708050', '#905060', '#507080', '#806050',
  '#6050a0', '#50a060', '#a06050',
]

// Each bench is 3 units wide centered at x=±3, z=-3. Surface at y=1.18.
const BENCH_CENTERS: [number, number][] = [[-3, -3], [3, -3]]
const SURFACE_Y = 1.18

function getSlotPosition(index: number): [number, number] {
  const benchIndex = index % 2
  const slotOnBench = Math.floor(index / 2)
  const offsets = [0, -0.85, 0.85, -1.5, 1.5]
  const xOffset = offsets[slotOnBench % offsets.length] ?? (slotOnBench * 0.6 - 1.2)
  const [bx, bz] = BENCH_CENTERS[benchIndex]
  return [bx + xOffset, bz]
}

interface SceneStore {
  models: ForgeModel[]
  selectedId: string | null
  addModel: (file: File) => Promise<void>
  selectModel: (id: string | null) => void
  updateModelPosition: (id: string, position: [number, number, number]) => void
  deleteModel: (id: string) => void
}

export const useSceneStore = create<SceneStore>((set, get) => ({
  models: [],
  selectedId: null,

  addModel: async (file: File) => {
    const geometry = await parseSTLFile(file)
    const scale = computeDisplayScale(geometry)
    const boundingBox = getBoundingBoxMM(geometry)
    const index = get().models.length

    const [sx, sz] = getSlotPosition(index)
    const scaledHalfHeight = scale * (geometry.boundingBox!.max.y - geometry.boundingBox!.min.y) / 2

    const model: ForgeModel = {
      id: crypto.randomUUID(),
      name: file.name.replace(/\.stl$/i, '').replace(/_/g, ' '),
      geometry,
      position: [sx, SURFACE_Y + scaledHalfHeight, sz],
      rotation: [0, 0, 0],
      scale,
      color: MODEL_COLORS[index % MODEL_COLORS.length],
      originalFilename: file.name,
      boundingBox,
      importedAt: new Date(),
    }

    set(state => ({ models: [...state.models, model] }))
  },

  selectModel: (id) => set({ selectedId: id }),

  updateModelPosition: (id, position) =>
    set(state => ({
      models: state.models.map(m => m.id === id ? { ...m, position } : m),
    })),

  deleteModel: (id) =>
    set(state => ({
      models: state.models.filter(m => m.id !== id),
      selectedId: state.selectedId === id ? null : state.selectedId,
    })),
}))
