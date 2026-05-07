import { useRef } from 'react'
import { useSceneStore } from '../store/sceneStore'

export function Toolbar() {
  const models = useSceneStore(state => state.models)
  const addModel = useSceneStore(state => state.addModel)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFiles = (files: FileList | null) => {
    if (!files) return
    Array.from(files)
      .filter(f => f.name.toLowerCase().endsWith('.stl'))
      .forEach(addModel)
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      padding: '12px 20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      pointerEvents: 'none',
    }}>
      <div style={{
        color: '#a0c0ff',
        fontFamily: 'system-ui, sans-serif',
        fontWeight: 700,
        fontSize: 18,
        letterSpacing: 3,
        textTransform: 'uppercase',
      }}>
        Forge
      </div>

      <div style={{ display: 'flex', gap: 10, alignItems: 'center', pointerEvents: 'all' }}>
        <input
          ref={inputRef}
          type="file"
          accept=".stl"
          multiple
          style={{ display: 'none' }}
          onChange={e => { handleFiles(e.target.files); e.target.value = '' }}
        />
        <button
          onClick={() => inputRef.current?.click()}
          style={{
            background: 'rgba(10,15,30,0.85)',
            border: '1px solid rgba(100,150,255,0.35)',
            color: '#a0c0ff',
            borderRadius: 8,
            padding: '7px 15px',
            cursor: 'pointer',
            fontFamily: 'system-ui, sans-serif',
            fontSize: 13,
            fontWeight: 500,
            backdropFilter: 'blur(10px)',
          }}
        >
          Import STL
        </button>
        <div style={{
          background: 'rgba(10,15,30,0.85)',
          border: '1px solid rgba(100,150,255,0.2)',
          borderRadius: 8,
          padding: '7px 12px',
          color: 'rgba(224,224,224,0.55)',
          fontFamily: 'system-ui, sans-serif',
          fontSize: 13,
          backdropFilter: 'blur(10px)',
        }}>
          {models.length} {models.length === 1 ? 'model' : 'models'}
        </div>
      </div>
    </div>
  )
}
