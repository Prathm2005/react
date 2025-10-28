import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [color,setColor]=useState("olive")
  return (
    <div  className="w-full  h-screen  duration-200  "
    
    style={{backgroundColor:color}}>

    <div  className="fixed flex flex-wrap  justify-center  bottom-12  inset-x-0  px-2" >
      
      <div  className="flex flex-wrap justify-center  gap-3  shadow-lg  bg-white  px-3  py-2  rounded-3xl">
        <button onClick={()=>{setColor("red")}}className="outline-none rounded-full  px-4 py-2 "
        
        style={{backgroundColor:"red"}}>Red</button>
        <button  onClick={()=>{setColor("green")}} className="outline-none rounded-full  px-4 py-2 "
        
        style={{backgroundColor:"Green"}}>Green</button>
        <button  onClick={()=>{setColor("yellow")}} className="outline-none rounded-full  px-4 py-2 "
        
        style={{backgroundColor:"Yellow"}}>Yellow</button>
        <button  onClick={()=>{setColor("pink")}} className="outline-none rounded-full  px-4 py-2 "
        
        style={{backgroundColor:"Pink"}}>Pink</button>
        <button  onClick={()=>{setColor("orange")}} className="outline-none rounded-full  px-4 py-2 "
        
        style={{backgroundColor:"Orange"}}>Orange</button>
        <button  onClick={()=>{setColor("brown")}} className="outline-none rounded-full  px-4 py-2 "
        
        style={{backgroundColor:"Brown"}}>Brown</button>
      </div>
      
    </div>
    </div>

  )
}

export default App
