import { useState } from "react";
import Login from "./components/Login";
import ProductList from "./components/ProductList";

function App() {
  const [user, setUser] = useState(null);

  console.log(user);

  const handleLogin = (loggedInUser) => setUser(loggedInUser);

  return user ? <ProductList /> : <Login onLoginSuccess={handleLogin} />;
}

export default App;
