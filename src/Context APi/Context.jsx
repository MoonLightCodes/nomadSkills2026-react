import React, {
  createContext,
  useReducer,
  useState,
  lazy,
  Suspense,
} from "react";
const LazyComponent = lazy(() => import("./Child"));

export const myContext = createContext();

const initialState = {
  name: "",
  age: "",
  pinCode: "",
};

export const Enums = {
  changeName: "CHANGE_NAME",
  changeAge: "CHANGE_AGE",
  changePinCode: "CHANGE_PIN_CODE",
};

const reducer = (state, action) => {
  switch (action.type) {
    case Enums.changeName:
      return { ...state, name: action.value };
    case Enums.changeAge:
      return { ...state, age: action.value };
    case Enums.changePinCode:
      return { ...state, pinCode: action.value };
    default:
      return state;
  }
};
let condition = false;
const Context = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <myContext.Provider value={{ state, dispatch }}>
      {condition && (
        <Suspense fallback={<div>Loading ...</div>}>
          <LazyComponent/>
        </Suspense>
      )}
    </myContext.Provider>
  );
};

export default Context;
