import React, { createContext, useReducer, useState } from 'react'
import Child from './Child';

export const myContext = createContext();

const initialState = {
  name: "",
  age: "",
  pinCode:""
};

export const Enums = {
  changeName : "CHANGE_NAME",
  changeAge : "CHANGE_AGE",
  changePinCode : "CHANGE_PIN_CODE"
}

const reducer = (state,action)=>{
   switch(action.type){
        case Enums.changeName: return {...state,name:action.value};
        case Enums.changeAge: return {...state,age:action.value};
        case Enums.changePinCode: return {...state,pinCode:action.value};
        default : return state;
    }
}

const Context = () => {
    const [state,dispatch]=useReducer(reducer,initialState)
  return (
    <myContext.Provider value={{state,dispatch}}>
        <Child/>
    </myContext.Provider>
  )
}


export default Context