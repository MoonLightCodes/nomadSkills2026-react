import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import PropsTopic from "./props/PropsTopic.jsx";
import TopicUseEffect from "./useEffect/TopicUseEffect.jsx";
import SunAi from "./geminaiChatbot/SunAi.jsx";

createRoot(document.getElementById("root")).render(
  <>
    {/* <App />
    <PropsTopic/> */}
    {/* <TopicUseEffect/> */}
    <SunAi/>
  </>,
);
