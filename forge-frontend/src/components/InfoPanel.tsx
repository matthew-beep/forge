import { useSceneStore } from '../store/sceneStore'

export function InfoPanel() {
  const models = useSceneStore(state => state.models)
  const selectedId = useSceneStore(state => state.selectedId)
  const selectModel = useSceneStore(state => state.selectModel)

  const model = models.find(m => m.id === selectedId)
  if (!model) return null

  return (
    <div style={{
      position: 'fixed',
      bottom: 20,
      right: 20,
      width: 260,
      background: 'rgba(10, 15, 30, 0.85)',
      border: '1px solid rgba(100, 150, 255, 0.2)',
      borderRadius: 12,
      backdropFilter: 'blur(10px)',
      color: '#e0e0e0',
      fontFamily: 'system-ui, sans-serif',
      fontSize: 13,
      padding: '14px 16px',
      pointerEvents: 'all',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 3 }}>{model.name}</div>
          <div style={{ color: 'rgba(224,224,224,0.45)', fontSize: 11 }}>{model.originalFilename}</div>
        </div>
        <button
          onClick={() => selectModel(null)}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'rgba(224,224,224,0.5)', fontSize: 18, lineHeight: 1, padding: '0 2px',
          }}
        >
          ×
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginBottom: 10 }}>
        {([
          ['W', model.boundingBox.width],
          ['H', model.boundingBox.height],
          ['D', model.boundingBox.depth],
        ] as [string, number][]).map(([label, value]) => (
          <div key={label} style={{
            background: 'rgba(100,150,255,0.08)',
            borderRadius: 6, padding: '6px 8px', textAlign: 'center',
          }}>
            <div style={{ color: 'rgba(224,224,224,0.5)', fontSize: 10, textTransform: 'uppercase' }}>{label}</div>
            <div style={{ color: '#a0c0ff', fontWeight: 600, fontSize: 12, marginTop: 1 }}>{value}mm</div>
          </div>
        ))}
      </div>

      <div style={{ color: 'rgba(224,224,224,0.4)', fontSize: 11 }}>
        Imported at {model.importedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </div>
    </div>
  )
}
