import React from 'react'
import './Entry.css'

const Entry = ({onStart}) => {
  return (
    <div className='container'>
      <h2>💻</h2>
        <h1>Ready to Challenge Your Typing Skills?📈</h1>
        <h3>Test your typing speed and accuracy in just one minute.</h3>
        
        <div className="card">
            <h2>Click Start to Type</h2>
            <input type="submit" value="Start"  id="toStart" onClick={onStart}/>
            <p>Note : Complete Challenge  in <span>⏱️ ONE</span> min </p>
        </div>
    </div>
  )
}

export default Entry
