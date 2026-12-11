const { useState, useRef } = React;

const winningPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],

  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],

  [0, 4, 8],
  [2, 4, 6]
]

function calculateWinner(squares) {
  return winningPatterns.find(pattern => {
    const [a, b, c] = pattern;

    return (
      squares[a] !== null &&
      squares[a] === squares[b] &&
      squares[b] === squares [c]
    )
  })
}

export function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const squareRefs = useRef([]);

  const currentPlayer = isXNext ? "X" : "O";
  
  const winningLine = calculateWinner(squares) || [];
  
  const winner = winningLine.length > 0 ? squares[winningLine[0]] : null;
  
  const isDraw = !winner && squares.every(square => square !== null);

  function handleClick(index) {
    if (squares[index] !== null || winner) {
      return;
    }

    const nextSquares = [...squares];
    nextSquares[index] = currentPlayer;
    setSquares(nextSquares);
    setIsXNext(prev => !prev);
  }
  
  function handleReset() {
    setSquares(Array(9).fill(null));
    setIsXNext(true);
    squareRefs.current[0]?.focus();
  }

  function handleKeyDown(event, index) {
    let nextIndex = index;

    switch (event.key) {
      case "ArrowUp":
        if (index >= 3) {
          nextIndex = index - 3;
        }
        break;
      case "ArrowDown":
        if (index < 6) {
          nextIndex = index + 3;
        }
        break;
      case "ArrowLeft":
        if (index % 3 !== 0) {
          nextIndex = index - 1;
        }
        break;
      case "ArrowRight":
        if (index % 3 !== 2) {
          nextIndex = index + 1;
        }
        break;
      default:
        return;
    }

    event.preventDefault();

    if (nextIndex >= 0 && nextIndex <= 8) {
      squareRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <main className='game-container'>
      <header className='game-header'>
        <p className='game-author'>Bintang I M S</p>
        <h1>Tic-Tac-Toe</h1>  
      </header>
      <div className='game-status'>
        <p>
          {winner ? 
            `Winner: ${winner}` :
            isDraw ?
            "It's a Draw!" :
            'Next Player:'}
        </p>
        <span 
          className={`current-player ${
            winner || (isDraw ? 'draw' : currentPlayer)
          }`}
        >
          {winner || (isDraw ? "-" : currentPlayer)}
        </span>
      </div>
      <div className='game-board'>
        {squares.map((square, index) => (
          <button
            key={index}
            ref={element => {
              squareRefs.current[index] = element
            }}
            className={`square ${square || ""} ${
              winningLine.includes(index) ? "winning" : ""
            }`}
            aria-label={`Square ${index + 1}`}
            onClick={() =>handleClick(index)}
            onKeyDown={event => handleKeyDown(event, index)}
          >
            {square}
          </button>
        ))}
      </div>
      <button 
        id='reset'
        className='reset-button'
        onClick={handleReset}
      >
        Reset Game
      </button>
    </main>
  )
}
