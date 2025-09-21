

import './App.css'
import Bottl from './assets/componant/Bottl'

const bottleFrech = fetch('https://raw.githubusercontent.com/ProgrammingHero1/awesome-water-bottles/refs/heads/main/public/bottles.json').then(res => res.json())

function App() {


  return (
    <>

      <h1 className=' font-bold text-center'>Amader Btull Dukhan And Shop</h1>
      <Bottl bottleFrech={bottleFrech}></Bottl>

    </>
  )
}

export default App
