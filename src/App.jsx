import { useState } from 'react'
import './App.css'
import confetti from 'canvas-confetti'
import { TURNS, WINNER_COMBOS } from './const'
import { Square } from './assets/components/Square'


function App() {

  const [board, setBoard] = useState(Array(9).fill(null))
  const [turn, setTurn] = useState(TURNS.X)
  const [winner, setWinner] = useState(null)

  const checkWinner = (boardToCheck) => {
    for (const combo of WINNER_COMBOS) {
      const [a, b, c] = combo;
      if (boardToCheck[a] && boardToCheck[a] === boardToCheck[b] && boardToCheck[a] === boardToCheck[c]) {
        return boardToCheck[a];
      }
    }
    return null;
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setTurn(TURNS.X);
    setWinner(null);
  }

  const updateBoard = (index) => {
    if (board[index] || winner) return;
    const newBoard = [...board];

    // spread operator to create a new array
    // rest operator to add the new value to the array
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
    }
    else if (newBoard.every(square => square !== null)) {
      setWinner(false); // It's a draw
    }
  }

  return (
    <>
      <main className="board">
        <h1>Tic Tac Toe</h1>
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

        {
          winner !== null && (
            <section className='winner'>
              <div className='text'>
                <h2>
                  {winner === false ? 'Empate' : 'Gano:'} 
                </h2>
                <header className='win'>
                  {winner && <Square>{winner}</Square>}
                </header>

                <footer>
                  <button className='btn' onClick={resetGame}>
                    Reset game
                  </button>
                </footer>
              </div>
            </section>
          )
        }
      </main>
    </>
  );
}

export default App
