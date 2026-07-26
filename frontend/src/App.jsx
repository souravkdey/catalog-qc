import { useState } from "react";
import Login from "./components/Login";
import ProductList from "./components/ProductList";

function App() {
  const [session, setSession] = useState(null);

  const handleLogin = (sessionInfo) => {
    setSession(sessionInfo);
  };

  return session ? <ProductList /> : <Login onLoginSuccess={handleLogin} />;
}

export default App;
