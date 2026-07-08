import { useState } from 'react'
import './App.css'
import Homepage from './pages/Homepage'
import Navbar from './components/Navbar'
import AppRouter from './router/AppRouter'
import Dashboard from './layout/dashboard'
import UserLog from './context/UserLog'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(true)
  return(
    <UserLog.Provider value={isLoggedIn}>
     <main>
        {isLoggedIn ? (
          <>
            <Navbar />
            <AppRouter />
          </>
        ) : (
          <Dashboard />
        )}

        <button
          style={{ border: "1px solid black", padding: "12px" }}
          onClick={() => setIsLoggedIn((prev) => !prev)}
        >
          {isLoggedIn ? "Logged In" : "Not Logged In"}
        </button>
      </main>
    </UserLog.Provider>
  )
}
 

export default App
