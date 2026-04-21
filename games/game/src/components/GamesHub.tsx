import { Link } from 'react-router-dom'

interface Game {
  id: string
  title: string
  description: string
  icon: string
  path: string
  badge?: string
}

const games: Game[] = [
  {
    id: 'snake',
    title: 'Forest Snake',
    description: 'Compete against AI snakes in the forest! Eat fruits to grow, avoid crashing into others. If you crash, your points go to them!',
    icon: '🐍',
    path: '/snake',
    badge: 'Multiplayer'
  },
  {
    id: 'paperio',
    title: 'Paper.io 2',
    description: 'Conquer territory by drawing paths! Capture land, attack enemy trails, and dominate the arena. Watch your back!',
    icon: '📄',
    path: '/paperio',
    badge: 'Territory'
  },
  {
    id: 'coming-soon-1',
    title: 'Coming Soon',
    description: 'More exciting games are on the way. Stay tuned for new adventures in the forest!',
    icon: '🎮',
    path: '#',
    badge: 'Soon'
  }
]

export default function GamesHub() {
  return (
    <div className="forest-container">
      <div className="games-hub">
        <header className="hub-header">
          <h1 className="hub-title">Forest Games</h1>
          <p className="hub-subtitle">Choose your adventure in the enchanted forest</p>
        </header>

        <div className="games-grid">
          {games.map((game) => (
            <Link
              key={game.id}
              to={game.path}
              className="game-card"
              onClick={(e) => game.path === '#' && e.preventDefault()}
              style={{ opacity: game.path === '#' ? 0.6 : 1, cursor: game.path === '#' ? 'not-allowed' : 'pointer' }}
            >
              <span className="game-card-icon">{game.icon}</span>
              <h2 className="game-card-title">{game.title}</h2>
              <p className="game-card-description">{game.description}</p>
              {game.badge && <span className="game-card-badge">{game.badge}</span>}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
