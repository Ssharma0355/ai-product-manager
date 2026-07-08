import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import AppRouter from "./router/AppRouter";
import Dashboard from "./layout/dashboard";
import UserLog from "./context/UserLog";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  return (
    <UserLog.Provider value={{ isLoggedIn, setIsLoggedIn }}>
      {isLoggedIn ? (
        <main>
          <Dashboard />
        </main>
      ) : (
        <main>
          <Navbar />
          <AppRouter />
        </main>
      )}
    </UserLog.Provider>
  );
}

export default App;
