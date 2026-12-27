import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav style={{ backgroundColor: 'black' , padding: '10px'}}>
        <ul style={{ display: 'flex', listStyle: 'none', margin: 0, padding: 0}}>
            <li style={{ marginRight: '15px' }}>
               <Link style={{ color: 'white', textDecoration: 'none' }} to="/">Home</Link>
            </li>
            <li>
               <Link style={{ color: 'white', textDecoration: 'none' }} to="/cart">Cart</Link>
            </li> 
            <li style={{ marginLeft: '15px' }}>
              <Link style={{ color: 'white', textDecoration: 'none' }} to='/users'>User</Link>
            </li >
            <li style={{ marginLeft: '15px' }}>
              <Link style={{ color: 'white', textDecoration: 'none' }} to='/timer'>Timer</Link>
            </li>
            <li style={{ marginLeft: '15px' }}>
                <Link style={{ color: 'white', textDecoration: 'none' }} to='/profile'>Profile</Link>
            </li>
            <li style={{ marginLeft: '15px'}}>
                <Link style={{ color: 'white', textDecoration: 'none'}} to='/counter'>Counter</Link>
            </li>
             <li style={{ marginLeft: '15px'}}>
                <Link style={{ color: 'white', textDecoration: 'none'}} to='/mode'>Modes</Link>
            </li>
             <li style={{ marginLeft: '15px'}}>
                <Link style={{ color: 'white', textDecoration: 'none'}} to='/login'>Login</Link>
            </li>
             <li style={{ marginLeft: '15px'}}>
                <Link style={{ color: 'white', textDecoration: 'none'}} to='/form'>Form</Link>
            </li>
            <li style={{ marginLeft: '15px'}}>
                <Link style={{ color: 'white', textDecoration: 'none'}} to='/language'>Language</Link>
            </li>
        </ul>
    </nav>
  )
}

export default Navbar
