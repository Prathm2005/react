import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [count, setCount] = useState(10)

  const addvalue=()=>{
    if(count<20){
      // count=count+1;
      // count=count+1;
      // count=count+1;
      // count=count+1;
      // count=count+1;
    setCount(prevCounter=> prevCounter+1)
    setCount(prevCounter=> prevCounter+1)
    setCount(prevCounter=> prevCounter+1)
    setCount(prevCounter=> prevCounter+1)
    setCount(prevCounter=> prevCounter+1)
    // setCount(count+1)
    // setCount(count+1)
    // setCount(count+1)
    }
  }

  const removeValue=()=>{
    if(count>0){

      // count=count-1;
      // setCount(count)

      setCount(prevCounter=> prevCounter-1)
    setCount(prevCounter=> prevCounter-1)
    setCount(prevCounter=> prevCounter-1)
    setCount(prevCounter=> prevCounter-1)
    setCount(prevCounter=> prevCounter-1)
    }
  }
  return (
    <>
    <h4>React Project</h4>
    <h2>coun value {count}</h2>

    <button onClick={addvalue}>Add</button>
    <button onClick={removeValue}>Delete</button>
    </>
  )
}

export default App
