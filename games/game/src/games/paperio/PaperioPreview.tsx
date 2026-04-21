import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function PaperioPreview() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height

    // Demo animation state
    interface Territory {
      color: string
      points: { x: number; y: number }[]
    }

    const territories: Territory[] = [
      {
        color: '#4CAF50',
        points: [
          { x: 100, y: 100 },
          { x: 200, y: 100 },
          { x: 200, y: 200 },
          { x: 100, y: 200 }
        ]
      },
      {
        color: '#2196F3',
        points: [
          { x: 350, y: 150 },
          { x: 450, y: 150 },
          { x: 450, y: 250 },
          { x: 350, y: 250 }
        ]
      },
      {
        color: '#FF5722',
        points: [
          { x: 200, y: 220 },
          { x: 300, y: 220 },
          { x: 300, y: 320 },
          { x: 200, y: 320 }
        ]
      }
    ]

    const players = [
      { x: 150, y: 150, color: '#4CAF50', trail: [] as { x: number; y: number }[] },
      { x: 400, y: 200, color: '#2196F3', trail: [] as { x: number; y: number }[] },
      { x: 250, y: 270, color: '#FF5722', trail: [] as { x: number; y: number }[] }
    ]

    let animationId: number
    let time = 0

    const drawBackground = () => {
      // Grid background
      ctx.fillStyle = '#1a1a2e'
      ctx.fillRect(0, 0, width, height)

      // Draw grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)'
      ctx.lineWidth = 1
      for (let x = 0; x < width; x += 30) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }
      for (let y = 0; y < height; y += 30) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }
    }

    const drawTerritory = (territory: Territory, offset: number) => {
      ctx.fillStyle = territory.color + '60'
      ctx.strokeStyle = territory.color
      ctx.lineWidth = 3

      ctx.beginPath()
      const firstPoint = territory.points[0]
      ctx.moveTo(
        firstPoint.x + Math.sin(time * 0.02 + offset) * 5,
        firstPoint.y + Math.cos(time * 0.02 + offset) * 5
      )

      for (let i = 1; i < territory.points.length; i++) {
        const point = territory.points[i]
        ctx.lineTo(
          point.x + Math.sin(time * 0.02 + offset + i) * 5,
          point.y + Math.cos(time * 0.02 + offset + i) * 5
        )
      }

      ctx.closePath()
      ctx.fill()
      ctx.stroke()
    }

    const drawPlayer = (player: typeof players[0], index: number) => {
      // Animate player position
      const offsetX = Math.sin(time * 0.03 + index * 2) * 30
      const offsetY = Math.cos(time * 0.025 + index * 2) * 20
      const x = player.x + offsetX
      const y = player.y + offsetY

      // Draw trail
      ctx.strokeStyle = player.color
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x - offsetX * 1.5, y - offsetY * 1.5)
      ctx.stroke()

      // Draw player
      ctx.fillStyle = player.color
      ctx.beginPath()
      ctx.arc(x, y, 12, 0, Math.PI * 2)
      ctx.fill()

      // White outline
      ctx.strokeStyle = 'white'
      ctx.lineWidth = 2
      ctx.stroke()
    }

    const animate = () => {
      time++

      drawBackground()

      // Draw territories
      territories.forEach((territory, i) => {
        drawTerritory(territory, i)
      })

      // Draw players
      players.forEach((player, i) => {
        drawPlayer(player, i)
      })

      // Draw "PREVIEW" text
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)'
      ctx.font = 'bold 60px sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('PREVIEW', width / 2, height / 2 + 20)

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <div className="forest-container">
      <div className="snake-preview">
        <div className="preview-content">
          <Link to="/" className="back-button">
            &larr; Back to Games
          </Link>

          <header className="preview-header">
            <h1 className="preview-title">Paper.io 2</h1>
            <p className="preview-subtitle">Conquer territory and dominate the arena!</p>
          </header>

          
          <section className="instructions-section">
            <h2 className="instructions-title">
              <span>How to Play</span>
            </h2>
            <ul className="instructions-list">
              <li>
                <span className="instruction-icon">Move</span>
                <span>Use WASD or arrow keys to move your character around</span>
              </li>
              <li>
                <span className="instruction-icon">Claim</span>
                <span>Leave your territory and draw a path to claim new areas</span>
              </li>
              <li>
                <span className="instruction-icon">Return</span>
                <span>Return to your territory to complete the capture</span>
              </li>
              <li>
                <span className="instruction-icon">Attack</span>
                <span>Cross enemy trails to eliminate them and steal their land</span>
              </li>
              <li>
                <span className="instruction-icon">Defend</span>
                <span>Protect your trail - if enemies cross it, you're out!</span>
              </li>
              <li>
                <span className="instruction-icon">Win</span>
                <span>Capture as much territory as possible to dominate!</span>
              </li>
            </ul>
          </section>

          <section className="controls-section">
            <h2 className="controls-title">Controls</h2>
            <div className="controls-grid">
              <span className="key">W / Up</span>
              <span className="key">S / Down</span>
              <span className="key">A / Left</span>
              <span className="key">D / Right</span>
            </div>
          </section>

          <button
            className="start-button"
            onClick={() => navigate('/paperio/play')}
          >
            Start Game
          </button>
        </div>
      </div>
    </div>
  )
}
