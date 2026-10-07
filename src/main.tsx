import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { IS_DEMO } from "./demo/mockMarket";

if (IS_DEMO) document.documentElement.classList.add("demo");

createRoot(document.getElementById("root")!).render(<App />);
