import React, { createContext, useState } from 'react'
import Child from './Child';

export const myContext = createContext();

const Context = () => {
    const[value,setValue] = useState("hello");
  return (
    <myContext.Provider value={{value,setValue}}>
        <Child/>
    </myContext.Provider>
  )
}


export default Context