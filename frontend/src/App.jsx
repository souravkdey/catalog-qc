import { useEffect, useState } from "react";
import Login from "./components/Login";
import ProductList from "./components/ProductList";

function App() {
  const [session, setSession] = useState(null);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setSession(null);
  };

  useEffect(() => {
    const userInfo = localStorage.getItem("user");
    const userToken = localStorage.getItem("token");

    if (userInfo && userToken) {
      setSession({
        token: userToken,
        user: JSON.parse(userInfo),
      });
    }
  }, []);

  return session ? (
    <ProductList
      currentUser={session.user}
      token={session.token}
      onLogout={handleLogout}
    />
  ) : (
    <Login onLoginSuccess={setSession} />
  );
}

export default App;
