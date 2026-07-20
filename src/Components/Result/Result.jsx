import React from 'react'
import './Result.css'

const Result = ({correct,wrong,acc,wpm,restart}) => {
  return (
    <>
    <div className="overlay"></div>

    <div className='result'>
        <h1>Your Result🎉</h1>

        <h2>🕑 WPM : {wpm}</h2>
        <h2>🎯 Acuuracy : {acc}%</h2>
        <h2>✅ Correct : {correct}</h2>
        <h2>❌ Wrong : {wrong}</h2>

        <button onClick={restart}>Restart</button>
    </div>
    </>
  );
};

export default Result
