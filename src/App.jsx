import { useState } from 'react'
import './App.css'
import Game from './game'

function App() {

  const [game, setGame] = useState(false);


  if (game) return (
    <div className="app">
      <Game setGame={setGame}></Game>
    </div>
  )
  else return (
    <div className="app">
      <h1 className='welcome-text'> Welcome to Where's Waldo Game</h1>
      <button onClick={() => { setGame(true) }} className='button'>Start Game</button>
    </div>
  )

}

export default App
