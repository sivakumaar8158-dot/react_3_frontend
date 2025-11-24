
import { Route, Routes } from "react-router-dom";
import './App.css';
import NavBar from "./components/Navbar";
import StateProcess from "./components/StateProcess";
import State from "./components/State";
import Fibanocci from "./components/Fibanocci";

const App = () => {
  return (
    <>
      <div className="app">
        <NavBar/>
        <main>
          <Routes>
            <Route path="/" element={<StateProcess/>} />
            <Route path="/State" element={<State/>} />
            <Route path="/Fibanocci" element={<Fibanocci/>} />
          </Routes>
        </main>
      </div>
    </>
  );
};

export default App;
