import React, { useState } from 'react'
import Entry from './Components/Entry/Entry'
import Typetest from './Components/TypeThings/Typetest/Typetest';

const App = () => {

  const[startTest,setTest]=useState(false);
  return (
    <div>
        {
          startTest?
          (
            <Typetest/>
          ):(
            <Entry onStart={()=>setTest(true)}/>
          )
        }
    </div>
  )
}

export default App
