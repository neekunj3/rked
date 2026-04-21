import { Link } from 'react-router-dom'

export default function PaperioGame() {
  return (
    <div className="forest-container">
      <div className="snake-game-container">
        <div className="game-header">
          <h1 className="game-title">Paper.io 2</h1>
          <Link to="/paperio" className="back-link">
            &larr; Back to Menu
          </Link>
        </div>

        <div className="game-canvas-container">
          <iframe
            src="/games/paperio2/index.html"
            className="game-iframe"
            title="Paper.io 2"
            style={{
              width: '800px',
              height: '600px',
              border: 'none',
              borderRadius: '12px',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)'
            }}
          />
        </div>
      </div>
    </div>
  )
}
