import { useState } from "react";
import Message from "../../Data/Message";
import Timer from "../TypeThings/Timer/Timer";
import './Navbar.css'


const Navbar = ({timeleft}) => {
  

  const[msg]=useState(Math.floor(Math.random()*Message.length))

  return (
    <div className='navbar'>
      <h1></h1>
      <h2 id="center">
        {Message[msg]}
      </h2>

      <div className="timer-box">
        <Timer timeleft={timeleft}/>
      </div>
    </div>
  )
}

export default Navbar
