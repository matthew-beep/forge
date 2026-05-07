import { useState, useEffect } from 'react'
import { useSceneStore } from '../store/sceneStore'

export function DropZone() {
  const [isDragging, setIsDragging] = useState(false)
  const addModel = useSceneStore(state => state.addModel)

  useEffect(() => {
    let counter = 0

    const onDragOver = (e: DragEvent) => e.preventDefault()

    const onDragEnter = (e: DragEvent) => {
      e.preventDefault()
      counter++
      setIsDragging(true)
    }

    const onDragLeave = () => {
      counter--
      if (counter === 0) setIsDragging(false)
    }

    const onDrop = (e: DragEvent) => {
      e.preventDefault()
      counter = 0
      setIsDragging(false)
      Array.from(e.dataTransfer?.files ?? [])
        .filter(f => f.name.toLowerCase().endsWith('.stl'))
        .forEach(addModel)
    }

    window.addEventListener('dragover', onDragOver)
    window.addEventListener('dragenter', onDragEnter)
    window.addEventListener('dragleave', onDragLeave)
    window.addEventListener('drop', onDrop)

    return () => {
      window.removeEventListener('dragover', onDragOver)
      window.removeEventListener('dragenter', onDragEnter)
      window.removeEventListener('dragleave', onDragLeave)
      window.removeEventListener('drop', onDrop)
    }
  }, [addModel])

  if (!isDragging) return null

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      background: 'rgba(10, 15, 30, 0.75)',
      border: '2px dashed rgba(100, 150, 255, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      pointerEvents: 'none',
    }}>
      <div style={{
        color: '#a0c0ff',
        fontSize: 20,
        fontWeight: 500,
        fontFamily: 'system-ui, sans-serif',
        letterSpacing: 1,
      }}>
        Drop STL files to import
      </div>
    </div>
  )
}
