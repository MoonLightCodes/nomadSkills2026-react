import React, { useEffect, useRef, useState } from "react";

const TopicUseRef = () => {
  const referenceToInput = useRef({});
  const [val,setVal] = useState("");
  console.log(referenceToInput.current)
  return (
    <div >
      <input
        type="text"
        className="border focus:border-8 focus:bg-green-400"
      />
      <Child setVal={setVal} referenceToInput={referenceToInput} />
    </div>
  );
};

const Child = React.memo(({ setVal,referenceToInput }) => {
    console.log("in child")
  return (
    <div className="mt-1">
      <button
        onClick={()=>(setVal({}),referenceToInput.current="hello")}
        className="p-1 bg-blue-400 rounded-2xl "
      >
        Click me to focus input tag
      </button>
    </div>
  );
});

export default TopicUseRef;
