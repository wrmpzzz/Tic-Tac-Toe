import { Square } from './Square';
import { useEffect } from 'react';
import confetti from "canvas-confetti";

export function WinnerModal({ winner, resetGame }) {
  useEffect(() => {
    if (winner && winner !== false) {
      confetti({
        particleCount: 200,
        spread: 80,
        origin: { y: 0.6 }
      });
    }
  }, [winner]);

  useEffect(() => {
    const handleKeyDown = (e) => e.key === 'Escape' && resetGame();
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [resetGame]);

  if (winner === null) return null;

  return (
    <div className="dark-modal-overlay">
      <div className="dark-modal-content animate-gradient">
        <div className="dark-modal-body">
          <h2 className="dark-modal-title">
            {winner === false ? '¡Empate! 🤝' : '🎉 ¡Victoria! 🎉'}
          </h2>

          {winner && (
            <div className="winner-highlight">
              <Square isWinner={true} darkMode={true}>
                {winner}
              </Square>
            </div>
          )}

          <p className="dark-modal-text">
            {winner === false
              ? 'La batalla fue reñida...'
              : `El jugador ${winner} domina el tablero`}
          </p>
        </div>

        <button
          className="dark-modal-button neon-effect"
          onClick={resetGame}
        >
          Jugar otra partida
        </button>
      </div>
    </div>
  );
}