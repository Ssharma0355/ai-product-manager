import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import UserLog from '../context/UserLog'

function Navbar() {
    const isLoggedIn = useContext(UserLog)
  return (
    <main>
        {isLoggedIn?
        <nav>
            <Link to={"/"}>Home</Link>
          <Link to={"/about"}>About</Link>
        </nav>:<p>Please login</p>  }
         
      

      
    </main>
  )
}

export default Navbar
