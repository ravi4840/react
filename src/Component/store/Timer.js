import './Timer.css'
import { useRef, useState } from "react";

function Timer(){
  const [time,setTime] = useState(0)
  const intervalRef = useRef(null)

  const startTimer = () =>{
    if(intervalRef.current !== null) return

    intervalRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 1)
    },1000)
  }

  const stopTimer =() =>{
    clearInterval(intervalRef.current)
    intervalRef.current = null
  }

  const resetTimer = () =>{
    clearInterval(intervalRef.current)
    intervalRef.current = null
    setTime(0)
  }

  return(
    <div className="timer-container">
      <h1>Timer App</h1>

      <h2>{time} sec</h2>

      <div className="btn-group">
        <button className='button1 btn btn-primary' onClick={startTimer}>Start</button>
        <button className='button2 btn btn-primary' onClick={stopTimer}>Stop</button>
        <button className='button3 btn btn-primary' onClick={resetTimer}>Reset</button>
      </div>
    </div>
  )
}

export default Timer;