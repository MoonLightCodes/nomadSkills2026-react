import React, { useContext, useEffect } from "react";
import { myContext , Enums} from "./Context";

const Child = () => {
  const { state, dispatch } = useContext(myContext);
  useEffect(()=>{
    console.log("Use Effect has ran");
  },[state.age])
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        console.log(state);
      }}
    >
      <input
        type="text"
        title="name"
        className="border"
        placeholder="Enter Your Name"
        onChange={(e) =>
          dispatch({ type: Enums.changeName, value: e.target.value })
        }
        value={state["name"]}
      />
      <input
        type="text"
        title="age"
        className="border"
        placeholder="Enter Your Age"
        onChange={(e) =>
          dispatch({ type: Enums.changeAge, value: e.target.value })
        }
        value={state["age"]}
      />
      <input
        type="text"
        title="age"
        className="border"
        placeholder="Enter Your PinCode"
        onChange={(e) =>
          dispatch({ type: Enums.changePinCode, value: e.target.value })
        }
        value={state["pinCode"]}
      />
      <button type="submit">Submit</button>
    </form>
  );
};

export default Child;
