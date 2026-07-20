import React from 'react'

const Timer = ({timeleft}) => {
  console.log(timeleft)
  return (
    <div>
      <h3>⏱️ 00:{timeleft}</h3 >
    </div>
  )
}

export default Timer
