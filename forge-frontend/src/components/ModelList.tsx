import { useState } from 'react'
import type { ForgeModel } from '../types'
import { useSceneStore } from '../store/sceneStore'

export function ModelList() {
  const models = useSceneStore(state => state.models)
  const selectedId = useSceneStore(state => state.selectedId)
  const selectModel = useSceneStore(state => state.selectModel)
  const deleteModel = useSceneStore(state => state.deleteModel)

  return (
    <div style={{
      position: 'fixed',
      top: 60,
      left: 20,
      width: 220,
      background: 'rgba(10, 15, 30, 0.85)',
      border: '1px solid rgba(100, 150, 255, 0.2)',
      borderRadius: 12,
      backdropFilter: 'blur(10px)',
      color: '#e0e0e0',
      fontFamily: 'system-ui, sans-serif',
      fontSize: 13,
      overflow: 'hidden',
      pointerEvents: 'all',
    }}>
      <div style={{
        padding: '10px 14px',
        borderBottom: '1px solid rgba(100, 150, 255, 0.15)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <span style={{ fontWeight: 600, color: '#a0c0ff', letterSpacing: 1, fontSize: 11, textTransform: 'uppercase' }}>
          Models
        </span>
        <span style={{
          background: 'rgba(100, 150, 255, 0.2)',
          color: '#a0c0ff',
          borderRadius: 10,
          padding: '1px 7px',
          fontSize: 11,
        }}>
          {models.length}
        </span>
      </div>

      {models.length === 0 ? (
        <div style={{ padding: '16px', color: 'rgba(224,224,224,0.4)', textAlign: 'center', fontSize: 12 }}>
          Drop STL files to begin
        </div>
      ) : (
        models.map(model => (
          <ModelRow
            key={model.id}
            model={model}
            isSelected={selectedId === model.id}
            onSelect={() => selectModel(selectedId === model.id ? null : model.id)}
            onDelete={() => deleteModel(model.id)}
          />
        ))
      )}
    </div>
  )
}

function ModelRow({ model, isSelected, onSelect, onDelete }: {
  model: ForgeModel
  isSelected: boolean
  onSelect: () => void
  onDelete: () => void
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: '7px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        cursor: 'pointer',
        background: isSelected
          ? 'rgba(100,150,255,0.12)'
          : hovered ? 'rgba(100,150,255,0.06)' : 'transparent',
        borderLeft: `2px solid ${isSelected ? '#a0c0ff' : 'transparent'}`,
        transition: 'background 0.12s',
      }}
    >
      <div style={{
        width: 8, height: 8, borderRadius: '50%',
        background: model.color, flexShrink: 0,
      }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {model.name}
        </div>
        <div style={{ color: 'rgba(224,224,224,0.5)', fontSize: 11, marginTop: 1 }}>
          {model.boundingBox.width} × {model.boundingBox.height} × {model.boundingBox.depth} mm
        </div>
      </div>
      <button
        onClick={e => { e.stopPropagation(); onDelete() }}
        title="Delete"
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: '#ff6060', fontSize: 15, lineHeight: 1, padding: '2px 3px',
          borderRadius: 4, opacity: hovered ? 1 : 0, transition: 'opacity 0.12s',
        }}
      >
        ×
      </button>
    </div>
  )
}
