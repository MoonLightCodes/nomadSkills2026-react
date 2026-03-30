import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import PropsTopic from "./props/PropsTopic.jsx";
import TopicUseEffect from "./useEffect/TopicUseEffect.jsx";
import SunAi from "./geminaiChatbot/SunAi.jsx";
import TopicUseRef from "./useRef/TopicUseRef.jsx";
import Context from "./Context APi/Context.jsx";
import UseReducer from "./use Reducer/UseReducer.jsx";
import CustomHook from "./custom hooks/CustomHook.jsx";

createRoot(document.getElementById("root")).render(
  <>
    {/* <App />
    <PropsTopic/> */}
    {/* <TopicUseEffect/> */}
    {/* <SunAi/> */}
    {/* <TopicUseRef/> */}
    {/* <Context/> */}
    {/* <UseReducer/> */}
    <CustomHook/>
  </>,
);
