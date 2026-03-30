import React, { useReducer, useState } from "react";

const initialState = {
  name: "",
  age: "",
};

const reducer = (state,action)=>{
    switch(action.type){
        case "CHANGE_NAME": return {...state,name:action.value};
        case "CHANGE_AGE": return {...state,age:action.value};
        default : return state;
    }
}

const UseReducer = () => {
    const [formInput,setFormInput] = useState(initialState);
    const [state,dispatch] = useReducer(reducer,initialState);
    return <form onSubmit={(e)=>{e.preventDefault();console.log(state)}}>
        <input type="text" title="name" className="border" placeholder="Enter Your Name" onChange={(e)=>dispatch({type:"CHANGE_NAME",value:e.target.value})} value={state["name"]}/>
        <input type="text" title="age" className="border" placeholder="Enter Your Age" onChange={(e)=>dispatch({type:"CHANGE_AGE",value:e.target.value})} value={state['age']}/>
        <button type="submit">Submit</button>
    </form>;
};

export default UseReducer;
