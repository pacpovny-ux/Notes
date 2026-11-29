import { useState, useMemo,useCallback, useEffect} from 'react'
import reactLogo from './assets/react.svg'
import './App.css'


const nums = new Array(30_000_000).fill(0).map((_, i)=>{
  return {
    index: i,
    isMagical: i===29_000_000
  }
})


function App() {
  const [count, setCount] = useState(0)
  const [first, setfirst] = useState(0)

  const increase = useCallback(() => {
    setCount(prev => prev+1 )
  }, [])

  useEffect(() => {
    console.log("Count is:", count)
  }, [count])

  return (
    <>
      <h1>{count}</h1>
      <h2></h2>
      <button onClick={increase}>Increase</button>
    </>
  )
}

export default App