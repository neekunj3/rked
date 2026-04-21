import { useEffect, useRef, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'

interface Point {
  x: number
  y: number
}

interface Snake {
  id: string
  name: string
  segments: Point[]
  direction: Point
  color: string
  score: number
  isPlayer: boolean
  isDead: boolean
  speed: number
}

interface Fruit {
  x: number
  y: number
  type: 'apple' | 'berry'
  points: number
}

const CANVAS_WIDTH = 800
const CANVAS_HEIGHT = 600
const SEGMENT_SIZE = 12
const INITIAL_LENGTH = 5
const FRUIT_COUNT = 15

const AI_NAMES = ['Forest Fox', 'Wild Wolf', 'Swift Deer', 'Cunning Bear']
const SNAKE_COLORS = ['#7cb342', '#ff7043', '#42a5f5', '#ab47bc', '#ffca28']

function createSnake(id: string, name: string, color: string, isPlayer: boolean, startX: number, startY: number): Snake {
  const segments: Point[] = []
  for (let i = 0; i < INITIAL_LENGTH; i++) {
    segments.push({ x: startX - i * SEGMENT_SIZE, y: startY })
  }
  return {
    id,
    name,
    segments,
    direction: { x: 1, y: 0 },
    color,
    score: 0,
    isPlayer,
    isDead: false,
    speed: isPlayer ? 3 : 2.5
  }
}

function createFruit(): Fruit {
  const isApple = Math.random() > 0.3
  return {
    x: Math.random() * (CANVAS_WIDTH - 40) + 20,
    y: Math.random() * (CANVAS_HEIGHT - 40) + 20,
    type: isApple ? 'apple' : 'berry',
    points: isApple ? 10 : 20
  }
}

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [gameOver, setGameOver] = useState(false)
  const [finalScore, setFinalScore] = useState(0)
  const [snakes, setSnakes] = useState<Snake[]>([])
  const gameStateRef = useRef<{
    snakes: Snake[]
    fruits: Fruit[]
    playerDirection: Point
    running: boolean
  }>({
    snakes: [],
    fruits: [],
    playerDirection: { x: 1, y: 0 },
    running: true
  })

  const initGame = useCallback(() => {
    const initialSnakes: Snake[] = [
      createSnake('player', 'You', SNAKE_COLORS[0], true, 100, CANVAS_HEIGHT / 2),
      createSnake('ai1', AI_NAMES[0], SNAKE_COLORS[1], false, CANVAS_WIDTH - 100, 100),
      createSnake('ai2', AI_NAMES[1], SNAKE_COLORS[2], false, CANVAS_WIDTH - 100, CANVAS_HEIGHT - 100),
      createSnake('ai3', AI_NAMES[2], SNAKE_COLORS[3], false, CANVAS_WIDTH / 2, 80),
      createSnake('ai4', AI_NAMES[3], SNAKE_COLORS[4], false, CANVAS_WIDTH / 2, CANVAS_HEIGHT - 80)
    ]

    const initialFruits: Fruit[] = Array.from({ length: FRUIT_COUNT }, () => createFruit())

    gameStateRef.current = {
      snakes: initialSnakes,
      fruits: initialFruits,
      playerDirection: { x: 1, y: 0 },
      running: true
    }

    setSnakes(initialSnakes)
    setGameOver(false)
  }, [])

  useEffect(() => {
    initGame()
  }, [initGame])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const state = gameStateRef.current
      const current = state.playerDirection

      switch (e.key.toLowerCase()) {
        case 'w':
        case 'arrowup':
          if (current.y === 0) state.playerDirection = { x: 0, y: -1 }
          break
        case 's':
        case 'arrowdown':
          if (current.y === 0) state.playerDirection = { x: 0, y: 1 }
          break
        case 'a':
        case 'arrowleft':
          if (current.x === 0) state.playerDirection = { x: -1, y: 0 }
          break
        case 'd':
        case 'arrowright':
          if (current.x === 0) state.playerDirection = { x: 1, y: 0 }
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let lastTime = 0
    const targetFPS = 60
    const frameInterval = 1000 / targetFPS

    const updateAI = (snake: Snake, allSnakes: Snake[], fruits: Fruit[]) => {
      if (snake.isDead || snake.isPlayer) return

      const head = snake.segments[0]

      // Find nearest fruit
      let nearestFruit: Fruit | null = null
      let minDist = Infinity
      for (const fruit of fruits) {
        const dist = Math.hypot(fruit.x - head.x, fruit.y - head.y)
        if (dist < minDist) {
          minDist = dist
          nearestFruit = fruit
        }
      }

      // Check for nearby threats (other snake heads)
      let threat: Point | null = null
      for (const other of allSnakes) {
        if (other.id === snake.id || other.isDead) continue
        const otherHead = other.segments[0]
        const dist = Math.hypot(otherHead.x - head.x, otherHead.y - head.y)
        if (dist < 80) {
          threat = otherHead
          break
        }
      }

      // Determine target direction
      let targetX = 0
      let targetY = 0

      if (threat && Math.random() > 0.3) {
        // Avoid threat
        targetX = head.x - threat.x
        targetY = head.y - threat.y
      } else if (nearestFruit) {
        // Go towards fruit
        targetX = nearestFruit.x - head.x
        targetY = nearestFruit.y - head.y
      }

      // Avoid walls
      const wallMargin = 50
      if (head.x < wallMargin) targetX = 1
      if (head.x > CANVAS_WIDTH - wallMargin) targetX = -1
      if (head.y < wallMargin) targetY = 1
      if (head.y > CANVAS_HEIGHT - wallMargin) targetY = -1

      // Change direction occasionally
      if (Math.random() < 0.05) {
        const directions = [
          { x: 1, y: 0 },
          { x: -1, y: 0 },
          { x: 0, y: 1 },
          { x: 0, y: -1 }
        ]
        const validDirs = directions.filter(
          d => !(d.x === -snake.direction.x && d.y === -snake.direction.y)
        )
        snake.direction = validDirs[Math.floor(Math.random() * validDirs.length)]
      } else if (Math.abs(targetX) > Math.abs(targetY)) {
        const newDir = { x: targetX > 0 ? 1 : -1, y: 0 }
        if (!(newDir.x === -snake.direction.x && newDir.y === -snake.direction.y)) {
          snake.direction = newDir
        }
      } else if (targetY !== 0) {
        const newDir = { x: 0, y: targetY > 0 ? 1 : -1 }
        if (!(newDir.x === -snake.direction.x && newDir.y === -snake.direction.y)) {
          snake.direction = newDir
        }
      }
    }

    const moveSnake = (snake: Snake) => {
      if (snake.isDead) return

      const head = snake.segments[0]
      const newHead = {
        x: head.x + snake.direction.x * snake.speed,
        y: head.y + snake.direction.y * snake.speed
      }

      snake.segments.unshift(newHead)
      snake.segments.pop()
    }

    const checkCollisions = (state: typeof gameStateRef.current) => {
      const { snakes, fruits } = state

      for (const snake of snakes) {
        if (snake.isDead) continue

        const head = snake.segments[0]

        // Check wall collision
        if (head.x < 0 || head.x > CANVAS_WIDTH || head.y < 0 || head.y > CANVAS_HEIGHT) {
          snake.isDead = true
          if (snake.isPlayer) {
            setFinalScore(snake.score)
            setGameOver(true)
            state.running = false
          }
          continue
        }

        // Check fruit collision
        for (let i = fruits.length - 1; i >= 0; i--) {
          const fruit = fruits[i]
          const dist = Math.hypot(fruit.x - head.x, fruit.y - head.y)
          if (dist < SEGMENT_SIZE + 8) {
            snake.score += fruit.points
            // Grow snake
            const tail = snake.segments[snake.segments.length - 1]
            for (let j = 0; j < 3; j++) {
              snake.segments.push({ ...tail })
            }
            // Replace fruit
            fruits[i] = createFruit()
          }
        }

        // Check collision with other snakes
        for (const other of snakes) {
          if (other.id === snake.id || other.isDead) continue

          // Check if head hits other snake's body
          for (let i = 0; i < other.segments.length; i++) {
            const segment = other.segments[i]
            const dist = Math.hypot(segment.x - head.x, segment.y - head.y)
            if (dist < SEGMENT_SIZE) {
              // Snake dies
              snake.isDead = true
              // Transfer points to the snake that was hit
              other.score += snake.score

              if (snake.isPlayer) {
                setFinalScore(snake.score)
                setGameOver(true)
                state.running = false
              }
              break
            }
          }
        }
      }

      // Update snakes state for leaderboard
      setSnakes([...snakes])
    }

    const drawForestBackground = () => {
      const gradient = ctx.createLinearGradient(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)
      gradient.addColorStop(0, '#1a2e1a')
      gradient.addColorStop(0.5, '#2d4a2d')
      gradient.addColorStop(1, '#1a2e1a')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

      // Draw subtle grid
      ctx.strokeStyle = 'rgba(74, 124, 74, 0.2)'
      ctx.lineWidth = 1
      for (let x = 0; x < CANVAS_WIDTH; x += 40) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, CANVAS_HEIGHT)
        ctx.stroke()
      }
      for (let y = 0; y < CANVAS_HEIGHT; y += 40) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(CANVAS_WIDTH, y)
        ctx.stroke()
      }
    }

    const drawFruit = (fruit: Fruit) => {
      if (fruit.type === 'apple') {
        ctx.fillStyle = '#e53935'
        ctx.beginPath()
        ctx.arc(fruit.x, fruit.y, 8, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#5d4037'
        ctx.fillRect(fruit.x - 1, fruit.y - 12, 2, 5)
        ctx.fillStyle = '#4caf50'
        ctx.beginPath()
        ctx.ellipse(fruit.x + 4, fruit.y - 10, 4, 2, 0.5, 0, Math.PI * 2)
        ctx.fill()
      } else {
        ctx.fillStyle = '#7b1fa2'
        ctx.beginPath()
        ctx.arc(fruit.x, fruit.y, 6, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = '#9c27b0'
        ctx.beginPath()
        ctx.arc(fruit.x - 3, fruit.y - 4, 5, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.arc(fruit.x + 3, fruit.y - 4, 5, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const drawSnake = (snake: Snake) => {
      if (snake.isDead) return

      snake.segments.forEach((segment, i) => {
        const radius = i === 0 ? SEGMENT_SIZE : SEGMENT_SIZE - 2

        // Draw segment
        ctx.beginPath()
        ctx.arc(segment.x, segment.y, radius, 0, Math.PI * 2)
        ctx.fillStyle = snake.color
        ctx.fill()
        ctx.strokeStyle = 'rgba(0,0,0,0.3)'
        ctx.lineWidth = 2
        ctx.stroke()

        // Draw pattern
        if (i % 3 === 0 && i > 0) {
          ctx.beginPath()
          ctx.arc(segment.x, segment.y, radius / 2, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(255,255,255,0.2)'
          ctx.fill()
        }

        // Draw eyes on head
        if (i === 0) {
          const eyeOffsetX = snake.direction.x * 3
          const eyeOffsetY = snake.direction.y * 3

          ctx.fillStyle = 'white'
          ctx.beginPath()
          ctx.arc(segment.x - 4 + eyeOffsetX, segment.y - 3 + eyeOffsetY, 4, 0, Math.PI * 2)
          ctx.arc(segment.x + 4 + eyeOffsetX, segment.y - 3 + eyeOffsetY, 4, 0, Math.PI * 2)
          ctx.fill()

          ctx.fillStyle = 'black'
          ctx.beginPath()
          ctx.arc(segment.x - 4 + eyeOffsetX, segment.y - 3 + eyeOffsetY, 2, 0, Math.PI * 2)
          ctx.arc(segment.x + 4 + eyeOffsetX, segment.y - 3 + eyeOffsetY, 2, 0, Math.PI * 2)
          ctx.fill()

          // Player indicator
          if (snake.isPlayer) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'
            ctx.font = 'bold 10px sans-serif'
            ctx.textAlign = 'center'
            ctx.fillText('YOU', segment.x, segment.y - 20)
          }
        }
      })
    }

    const gameLoop = (currentTime: number) => {
      const state = gameStateRef.current

      if (!state.running) {
        return
      }

      animationId = requestAnimationFrame(gameLoop)

      const deltaTime = currentTime - lastTime
      if (deltaTime < frameInterval) return
      lastTime = currentTime - (deltaTime % frameInterval)

      // Update player direction
      const player = state.snakes.find(s => s.isPlayer)
      if (player && !player.isDead) {
        player.direction = state.playerDirection
      }

      // Update AI
      for (const snake of state.snakes) {
        updateAI(snake, state.snakes, state.fruits)
      }

      // Move snakes
      for (const snake of state.snakes) {
        moveSnake(snake)
      }

      // Check collisions
      checkCollisions(state)

      // Draw
      drawForestBackground()
      state.fruits.forEach(drawFruit)
      state.snakes.forEach(drawSnake)
    }

    animationId = requestAnimationFrame(gameLoop)

    return () => cancelAnimationFrame(animationId)
  }, [])

  const handleMobileControl = (direction: Point) => {
    const current = gameStateRef.current.playerDirection
    if (
      (direction.x !== 0 && current.x === 0) ||
      (direction.y !== 0 && current.y === 0)
    ) {
      gameStateRef.current.playerDirection = direction
    }
  }

  const sortedSnakes = [...snakes].sort((a, b) => b.score - a.score)
  const playerSnake = snakes.find(s => s.isPlayer)

  return (
    <div className="forest-container">
      <div className="snake-game-container">
        <div className="game-header">
          <h1 className="game-title">Forest Snake</h1>
          <div className="score-display">
            <div className="score-item">
              <span className="score-label">Your Score</span>
              <span className="score-value">{playerSnake?.score || 0}</span>
            </div>
            <div className="score-item">
              <span className="score-label">Alive</span>
              <span className="score-value">{snakes.filter(s => !s.isDead).length}</span>
            </div>
          </div>
        </div>

        <div className="game-canvas-container">
          <canvas
            ref={canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            className="game-canvas"
          />
        </div>

        <div className="mobile-controls">
          <button className="mobile-btn up" onClick={() => handleMobileControl({ x: 0, y: -1 })}>↑</button>
          <button className="mobile-btn left" onClick={() => handleMobileControl({ x: -1, y: 0 })}>←</button>
          <button className="mobile-btn down" onClick={() => handleMobileControl({ x: 0, y: 1 })}>↓</button>
          <button className="mobile-btn right" onClick={() => handleMobileControl({ x: 1, y: 0 })}>→</button>
        </div>

        <div className="leaderboard">
          <h3 className="leaderboard-title">Leaderboard</h3>
          <ul className="leaderboard-list">
            {sortedSnakes.map((snake, index) => (
              <li
                key={snake.id}
                className={`leaderboard-item ${snake.isPlayer ? 'player' : ''} ${snake.isDead ? 'dead' : ''}`}
              >
                <span className="snake-name">
                  <span className="snake-color" style={{ backgroundColor: snake.color }} />
                  {index + 1}. {snake.name}
                </span>
                <span className="snake-score">{snake.score}</span>
              </li>
            ))}
          </ul>
        </div>

        {gameOver && (
          <div className="game-over-overlay">
            <div className="game-over-content">
              <h2 className="game-over-title">Game Over</h2>
              <p className="final-score">
                Final Score: <span>{finalScore}</span>
              </p>
              <div className="game-buttons">
                <button
                  className="game-button primary"
                  onClick={() => {
                    initGame()
                  }}
                >
                  Play Again
                </button>
                <Link to="/snake" className="game-button secondary">
                  Back to Menu
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
