import { useState } from 'react'
import confetti from 'canvas-confetti'

import { Square } from './assets/components/Square'
import { TURNS } from './const'
import { checkEndGame, checkWinner } from './assets/logic/boad'
import { WinnerModal } from './assets/components/WinnerModal'
import useSound from 'use-sound'

import clickSound from './assets/sound/click.mp3';
import winSound from './assets/sound/win.mp3';


function App() {
  const [board, setBoard] = useState(() => {
    const boardFromStorage = window.localStorage.getItem('board')
    return boardFromStorage ? JSON.parse(boardFromStorage) : Array(9).fill(null);
  });
  const [turn, setTurn] = useState(TURNS.X)
  const [winner, setWinner] = useState(null)
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);

  const [playClick] = useSound(clickSound, {soundEnabled: isSoundEnabled });
  const [playWin] = useSound(winSound, { soundEnabled: isSoundEnabled });

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setTurn(TURNS.X);
    setWinner(null);
  }

  const updateBoard = (index) => {
    if (board[index] || winner) return;
    if (isSoundEnabled) {
      playClick(); // Play click sound when a square is clicked 
    }
    const newBoard = [...board];
    // spread operator to create a new array
    // rest operator to add the new value to the array
    window.localStorage.setItem('turn', turn);
    window.localStorage.setItem('board', JSON.stringify(newBoard));

    newBoard[index] = turn;
    setBoard(newBoard);

    const newTurn = turn === TURNS.X ? TURNS.O : TURNS.X;
    setTurn(newTurn);

    const newWinner = checkWinner(newBoard);
    if (newWinner) {
      setWinner(newWinner);
      confetti(
        { particleCount: 100, spread: 70, origin: { y: 0.6 } }
      )
      if (isSoundEnabled) playWin(); // Play win sound when a player wins
    }
    else if (checkEndGame(newBoard)) {
      setWinner(false); // It's a draw
    }

  }

  const toggleSound = () => {
    setIsSoundEnabled(prev => !prev);
  }

  return (
    <>
      <main className="board">
        <h1>Tic Tac Toe</h1>
        <button className="sound-button" onClick={toggleSound}>
          {isSoundEnabled ? '🔊' : '🔇'}
        </button>
        <section className="game">
          {board.map((square, index) => (
            <Square
              key={index}
              index={index}
              updateBoard={updateBoard}>
              {square}
            </Square>
          ))}
        </section>

        <section className='turn'>
          <Square isSelected={turn === TURNS.X}>
            {TURNS.X}
          </Square>

          <Square isSelected={turn === TURNS.O}>
            {TURNS.O}
          </Square>
        </section>

        <WinnerModal winner={winner} resetGame={resetGame} />
      </main>
    </>
  );
}

export default App
