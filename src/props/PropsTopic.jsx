import React, { useState } from "react";
const arr = ["hello ", "I am watching news "];
const SubChild = ({ children }) => {
  if (7 > 9) {
    return children;
  }
  return <div onClick={()=>console.log(prompt(" clicked "))}>no text</div>;
};
const Child = ({ children, text, onClick }) => {
    const [checked,setChecked] = useState(true);
  return (
    <div onClick={onClick} onDragCapture={() => console.log("drag started")}>
      {children}
      {/* conditional rendering */}
      {true ? text : "i am not visible"}
      {false && <div>{text}</div>}
      <SubChild>
        <div>i am sub child param</div>
      </SubChild>
      {/* react list  */}
      {[<div>hello</div>, "world"]}
      {arr.map((e) => (
        <span className="text-amber-900">{e}</span>
      ))}
      {/* text area  */}
      <textarea>jbjhf</textarea>
      {/* div as text  */}
      <div contentEditable={true} onInput={(e)=>console.log(e.currentTarget.textContent)}>
        <p className="fixed top-0">i am para</p>
      </div>
      <input type="checkbox"  checked={checked} onChange={()=>setChecked(p=>!p)}/>
    </div>
  );
};
const PropsTopic = () => {
  return (
    <>
      <div
        onDragEnter={() => {
          console.log("draged over parent");
        }}
      >
        PropsTopic
      </div>
      <Child
        text="hello"
        onClick={() => {
          console.log("clicked on child");
        }}
      >
        <div>from parent to child</div>
        <div>from parent to child::1</div>
        <div>from parent to child::2</div>
      </Child>
    </>
  );
};

export default PropsTopic;
