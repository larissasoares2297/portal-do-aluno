import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// TODO (passo 1): envolva o <App /> com o <BrowserRouter>.
 import { BrowserRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
