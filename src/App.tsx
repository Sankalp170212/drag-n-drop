import { useState, type DragEvent } from 'react'
import './App.css'

const INITIAL_DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

function App() {
  const [digits, setDigits] = useState<string[]>(INITIAL_DIGITS)
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

  const handleDragStart = (event: DragEvent<HTMLDivElement>, index: number) => {
    setDraggedIndex(index)
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', String(index))
  }

  const handleDragEnter = (event: DragEvent<HTMLDivElement>, index: number) => {
    event.preventDefault()
    if (draggedIndex !== index) {
      setDragOverIndex(index)
    }
  }

  const handleDragOver = (event: DragEvent<HTMLDivElement>, index: number) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
    if (draggedIndex !== index && dragOverIndex !== index) {
      setDragOverIndex(index)
    }
  }

  const handleDragLeave = (event: DragEvent<HTMLDivElement>, index: number) => {
    const relatedTarget = event.relatedTarget as Node | null
    if (relatedTarget && event.currentTarget.contains(relatedTarget)) {
      return
    }
    if (dragOverIndex === index) {
      setDragOverIndex(null)
    }
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>, dropIndex: number) => {
    event.preventDefault()
    const rawSource = event.dataTransfer.getData('text/plain')
    const parsedSource = rawSource === '' ? NaN : Number(rawSource)
    const sourceIndex = draggedIndex ?? (Number.isInteger(parsedSource) ? parsedSource : null)

    if (
      sourceIndex !== null &&
      sourceIndex >= 0 &&
      sourceIndex < digits.length &&
      sourceIndex !== dropIndex
    ) {
      setDigits((prev) => {
        const next = [...prev]
        const [moved] = next.splice(sourceIndex, 1)
        next.splice(dropIndex, 0, moved)
        return next
      })
    }

    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  const handleDragEnd = () => {
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  return (
    <main className="card">
      <h1 className="title">Drag &amp; Drop Digits</h1>
      <p className="subtitle">Drag the boxes to reorder the digits 0–9.</p>

      <div className="digits-grid" role="list" aria-label="Reorderable digits">
        {digits.map((digit, index) => {
          const isDragging = draggedIndex === index
          const isDragOver = dragOverIndex === index && draggedIndex !== index
          const boxClasses = [
            'digit-box',
            isDragging ? 'dragging' : '',
            isDragOver ? 'drag-over' : '',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <div
              key={digit}
              role="listitem"
              draggable
              className={boxClasses}
              onDragStart={(e) => handleDragStart(e, index)}
              onDragEnter={(e) => handleDragEnter(e, index)}
              onDragOver={(e) => handleDragOver(e, index)}
              onDragLeave={(e) => handleDragLeave(e, index)}
              onDrop={(e) => handleDrop(e, index)}
              onDragEnd={handleDragEnd}
            >
              {digit}
            </div>
          )
        })}
      </div>

      <p className="tip">
        Tip: Try reordering to make <code className="tip-code">0123456789</code> or reverse it!
      </p>
    </main>
  )
}

export default App
