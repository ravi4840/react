import './Counter.css'
import React, { useState } from 'react'

function Counter () {
    const [count, setCount] = useState(0)
  return (
    <div className='counter-container'>
      <div className='counter-card'>
        <h1>Counter App</h1>

        <h2>{count}</h2>

        <div className='btn-group'>
           <button className='decrement' onClick={() => setCount(count - 1)}>-</button>
           <button className='increment' onClick={() => setCount(count + 1)}>+</button>
        </div>
      </div>
    </div>
  )
}

export default Counter
