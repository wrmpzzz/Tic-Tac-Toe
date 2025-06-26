import './App.css'

const TURNS = {
  X: 'x',
  O: 'o'
}

const board = Array(9).fill(null)

const Square = ({ children, updateBoard, index }) => {
  return (
      <div className="square" onClick={updateBoard} index={index}>
        {children}
      </div>
    )
  }

function App() {
  return (
    <>
      <main className="board">
        <h1>Tic Tac Toe</h1>
        <section className="game">
          {board.map((_, index) => (
            <Square key={index} index={index} updateBoard={() => {}}>
              {index}
            </Square>
          ))}
        </section>
      </main>
    </>
  );
}

export default App
