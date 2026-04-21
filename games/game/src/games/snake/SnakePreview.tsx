import { useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function SnakePreview() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Demo animation state
    const demoSnakes = [
      {
        segments: Array.from({ length: 8 }, (_, i) => ({
          x: 100 + i * 15,
          y: 150,
        })),
        color: "#7cb342",
        direction: { x: -1, y: 0 },
      },
      {
        segments: Array.from({ length: 6 }, (_, i) => ({
          x: 400 - i * 15,
          y: 200,
        })),
        color: "#ff7043",
        direction: { x: 1, y: 0 },
      },
      {
        segments: Array.from({ length: 5 }, (_, i) => ({
          x: 300,
          y: 100 + i * 15,
        })),
        color: "#42a5f5",
        direction: { x: 0, y: -1 },
      },
    ];

    const fruits = [
      { x: 200, y: 180, type: "apple" },
      { x: 350, y: 120, type: "berry" },
      { x: 150, y: 250, type: "apple" },
      { x: 450, y: 200, type: "berry" },
    ];

    let animationId: number;
    let time = 0;

    const drawForestBackground = () => {
      // Dark forest gradient
      const gradient = ctx.createLinearGradient(0, 0, width, height);
      gradient.addColorStop(0, "#1a2e1a");
      gradient.addColorStop(0.5, "#2d4a2d");
      gradient.addColorStop(1, "#1a2e1a");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Draw some subtle grass/foliage patterns
      ctx.fillStyle = "rgba(74, 124, 74, 0.3)";
      for (let i = 0; i < 30; i++) {
        const x = (i * 37 + time * 0.1) % width;
        const y = Math.sin(i + time * 0.01) * 20 + 150;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawSnake = (snake: (typeof demoSnakes)[0], offset: number) => {
      snake.segments.forEach((segment, i) => {
        const x = segment.x + Math.sin(time * 0.05 + i * 0.3) * 2 + offset;
        const y = segment.y + Math.cos(time * 0.05 + i * 0.3) * 2;

        ctx.beginPath();
        const radius = i === 0 ? 12 : 10 - i * 0.3;
        ctx.arc(x, y, Math.max(radius, 5), 0, Math.PI * 2);
        ctx.fillStyle = snake.color;
        ctx.fill();
        ctx.strokeStyle = "rgba(0,0,0,0.3)";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Eyes on head
        if (i === 0) {
          ctx.fillStyle = "white";
          ctx.beginPath();
          ctx.arc(x - 4, y - 3, 3, 0, Math.PI * 2);
          ctx.arc(x + 4, y - 3, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "black";
          ctx.beginPath();
          ctx.arc(x - 4, y - 3, 1.5, 0, Math.PI * 2);
          ctx.arc(x + 4, y - 3, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    };

    const drawFruit = (fruit: (typeof fruits)[0]) => {
      const bobY = Math.sin(time * 0.08 + fruit.x) * 3;

      if (fruit.type === "apple") {
        // Apple
        ctx.fillStyle = "#e53935";
        ctx.beginPath();
        ctx.arc(fruit.x, fruit.y + bobY, 8, 0, Math.PI * 2);
        ctx.fill();
        // Stem
        ctx.fillStyle = "#5d4037";
        ctx.fillRect(fruit.x - 1, fruit.y + bobY - 12, 2, 5);
        // Leaf
        ctx.fillStyle = "#4caf50";
        ctx.beginPath();
        ctx.ellipse(
          fruit.x + 4,
          fruit.y + bobY - 10,
          4,
          2,
          0.5,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      } else {
        // Berry
        ctx.fillStyle = "#7b1fa2";
        ctx.beginPath();
        ctx.arc(fruit.x, fruit.y + bobY, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#9c27b0";
        ctx.beginPath();
        ctx.arc(fruit.x - 3, fruit.y + bobY - 4, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(fruit.x + 3, fruit.y + bobY - 4, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const animate = () => {
      time++;

      drawForestBackground();

      // Draw fruits
      fruits.forEach(drawFruit);

      // Draw snakes with movement
      demoSnakes.forEach((snake, i) => {
        drawSnake(snake, Math.sin(time * 0.02 + i) * 30);
      });

      // Draw "DEMO" text
      ctx.fillStyle = "rgba(255, 255, 255, 0.1)";
      ctx.font = "bold 60px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("PREVIEW", width / 2, height / 2 + 20);

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div className="forest-container">
      <div className="snake-preview">
        <div className="preview-content">
          <Link to="/" className="back-button">
            ← Back to Games
          </Link>

          <header className="preview-header">
            <h1 className="preview-title">🐍 Forest Snake</h1>
            <p className="preview-subtitle">
              Compete against AI snakes in an epic forest battle!
            </p>
          </header>

          <section className="instructions-section">
            <h2 className="instructions-title">
              <span>📜</span> How to Play
            </h2>
            <ul className="instructions-list">
              <li>
                <span className="instruction-icon">🎯</span>
                <span>
                  Control your snake and collect fruits to grow longer and earn
                  points
                </span>
              </li>
              <li>
                <span className="instruction-icon">🍎</span>
                <span>
                  Apples give you 10 points, berries give you 20 points
                </span>
              </li>
              <li>
                <span className="instruction-icon">⚔️</span>
                <span>
                  Compete against 4 AI snakes - be the last one standing!
                </span>
              </li>
              <li>
                <span className="instruction-icon">💀</span>
                <span>
                  If you crash into another snake, you die and they get all your
                  points
                </span>
              </li>
              <li>
                <span className="instruction-icon">🏆</span>
                <span>
                  Survive as long as possible and rack up the highest score
                </span>
              </li>
              <li>
                <span className="instruction-icon">🚫</span>
                <span>
                  Avoid the forest edges - hitting the boundary means game over!
                </span>
              </li>
            </ul>
          </section>

          <section className="controls-section">
            <h2 className="controls-title">🎮 Controls</h2>
            <div className="controls-grid">
              <span className="key">↑ W</span>
              <span className="key">↓ S</span>
              <span className="key">← A</span>
              <span className="key">→ D</span>
            </div>
          </section>

          <button
            className="start-button"
            onClick={() => navigate("/snake/play")}
          >
            Start Game
          </button>
        </div>
      </div>
    </div>
  );
}
