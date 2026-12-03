// TODO (passo 1): monte as rotas do app.
 import { Routes, Route } from "react-router-dom";
 import Login from "./paginas/Login.jsx";
 import Portal from "./paginas/Portal.jsx";
import RotaProtegida from "./components/RotaProtegida.jsx";  // (passo 4)

export default function App() {
  
 return (
  <Routes>
    <Route path="/login" element={<Login />} />
    <Route path="/" element={<RotaProtegida><Portal /></RotaProtegida>} />
  </Routes>
);
}