import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import DCode from "./components/DCode";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <DCode />
  </StrictMode>
);
