import React, { useEffect, useState } from "react";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: "AIzaSyACssI-EyjMxDxVpFTQPcIdvqxSgd1n68E",
});

const SunAi = () => {
  const [chats, setChats] = useState([]);
  const [inp, setInp] = useState("");
  async function getResponse() {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: inp.trim()
        ? "instructions: every thing in a jsx componet so i can render that as a child from react use tatilwind  \n prompt:" +
          inp
        : "hai google",
    });
    setChats((p) => [...p, response.text]);
  }
  useEffect(() => {
    getResponse();
  }, []);
  return (
    <>
      {chats.map((e, i) => (
        <div key={i}>{e}</div>
      ))}
      <input type="text" value={inp} onChange={(e) => setInp(e.target.value)} />
      <button onClick={getResponse}>SEND</button>
    </>
  );
};

export default SunAi;
