import { useState } from 'react'
import './App.css'
import NumberCount from './Components/NumberCount';
import NumEffect from './Components/NumEffect';







function App() {

  const [car, setCar] = useState({
    brand: "toyoto",
    model: "delta",
    year: "2025",
    color: "Orange"
  });

  const changeCar = ()=>{
    setCar((prev)=>{
      return {...prev, color: "Red"}
    })
  }
//##########################################################
  const [color, setColor] = useState('Red')
  const changeColor = ()=>{
    setColor('Blue')
  }
 
  return (
    <>
    <h1>My fovourite color {color}</h1>
    <button onClick={changeColor}>Blue</button>

    <h2>My car {car.brand} model {car.model} percuse {car.year} and color {car.color}</h2>
    <button onClick={changeCar}>color</button>

    <NumberCount/>
    <NumEffect/>
    
    </>
  )
}

export default App
