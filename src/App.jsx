import React, { useState } from "react";
const Child = React.memo(function () {
  console.log("in Child");
  return <div>Child</div>;
});
const formSchema = {
  name: "",
  age: "",
  gender: "",
  phone:""
};
const keys = Object.keys(formSchema);
const App = () => {
  const [form, setForm] = useState(formSchema);
  function submitCall(e) {
    e.preventDefault();
  }
  function onInputChanged(pre, event) {
    return { ...pre, [event.target.title]: event.target.value };
  }
  console.log("submitted");
  return (
    <>
      <form onSubmit={submitCall} className="border h-screen">
        {keys.map((key) => {
          return (
            <>
              <label htmlFor={key}>Enter {key.charAt(0).toUpperCase()+key.substring(1)}</label>
              <input
                type={(()=>{
                  switch(key){
                    case "phone":
                      return "number"
                    default:
                      return "text"
                  }
                })()}
                id={key}
                value={form[key]}
                title={key}
                onChange={(event) =>
                  setForm((pre) => onInputChanged(pre, event))
                }
              />
            </>
          );
        })}
        <button type="submit">SUBMIT</button>
      </form>
      <Child />
    </>
  );
};

export default App;
