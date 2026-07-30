import { useEffect, useState } from "react";
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";

const USER_KEY = "user";
const TOKEN_KEY = "token";

function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    const userInfo = localStorage.getItem(USER_KEY);
    const userToken = localStorage.getItem(TOKEN_KEY);

    if (userInfo && userToken) {
      setSession({
        user: JSON.parse(userInfo),
        token: userToken,
      });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(TOKEN_KEY);
    setSession(null);
  };

  return session ? (
    <Dashboard
      currentUser={session.user}
      token={session.token}
      onLogout={handleLogout}
    />
  ) : (
    <Login onLoginSuccess={setSession} />
  );
}

export default App;
