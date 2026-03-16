import { useState } from "react";
import Login from "./components/Login";
import Signin from "./components/Signin";

function App() {
  const [isLogin, setIsLogin] = useState(true); // Login, Register State

  return (
    <div className="app-container">
      {isLogin ? (
        <Login setToggle={setIsLogin} />
      ) : (
        <Signin setToggle={setIsLogin} />
      )}
    </div>
  );
}

export default App;
