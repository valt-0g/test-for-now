import { useEffect, useState } from 'react'
import Navbar from './Components/Navbar.jsx'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import ReactPropsTeacher from './ReactPropsTeacher.jsx'
import Greeting from './Components/Greeting.jsx'
import Cards from './Components/Cards.jsx'
import ReactHooksTeacher from './Components/ReactHooksTeacher.jsx'
import Data from './Components/Data.jsx'
import State from './Components/State.jsx'
function App() {
 const [count, setCount] = useState(0);



  return (
    <>
    <Data/>
    <State/>
    
<Navbar/>
 <ReactHooksTeacher/>
      <ReactPropsTeacher/>
      <Greeting  name="vansh" />
      <Greeting name="abhinav"/>
       <Cards name="Perfume" product="fragrance"/>
         <Cards name="chips" product="eat"/>
           <Cards name="bed" product="sleep"/>
             <Cards name="cooler" product="cool"/>
               <Cards name="Ac" product="Dc"/>
               <Data/>
    </>
  )
}

export default App
