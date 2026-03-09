import React, { useEffect, useState } from "react";

const TopicUseEffect = () => {
  /*
    🌀 React useEffect — Lifecycle Analogy

    - componentDidMount → useEffect(() => {...}, [])
    - componentDidUpdate → useEffect(() => {...}, [dependencies])
    - componentWillUnmount → return cleanup function inside useEffect
    - componentDidRender (every render) → useEffect(() => {...}) with no dependency array

    📌 Dependency Array Behavior:
    - [] (empty): runs only once, after initial mount
    - absent: runs after every render
    - [var]: runs whenever `var` changes
    - multiple deps: [a, b, c] → runs when any of them change

    ⚡ Cleanup:
    - return () => {...} inside useEffect
    - runs before component unmount
    - also runs before re-executing effect when dependencies change
  */

  const [rerender, setRerender] = useState({});

  console.log("➡️ Outside useEffect: runs every render");

  useEffect(() => {
    console.log("✨ Inside useEffect: runs after render");
    const timer = setTimeout(() => console.log("executed after 2 sec"), 2000);
    // setRerender({})
    // const timerIntervel = setInterval(() => console.log("executed after 2 sec"), 2000);
    // Example cleanup
    return () => {
      clearTimeout(timer);
      console.log("🧹 Cleanup: runs before next effect or on unmount");
    };
  },[rerender]);

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", cursor: "pointer" }}
      onClick={() => setRerender({})}
    >
      TopicUseEffect (click me to re-render)
    </div>
  );
};

export default TopicUseEffect;
