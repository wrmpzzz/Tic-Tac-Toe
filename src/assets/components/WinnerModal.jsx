import { Square } from './Square'

export function WinnerModal({ winner, resetGame }) {
  return (
    <>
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
    </>
  )
}
