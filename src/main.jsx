import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// TODO (passo 1): envolva o <App /> com o <HashRouter>.
 import { HashRouter } from "react-router-dom";

ReactDOM.createRoot(document.getElementById("root")).render(
  <HashRouter>
    <App />
  </HashRouter>
);
