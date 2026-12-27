import React from 'react'
import {BrowserRouter , Routes, Route} from 'react-router-dom'
import Navbar from './Component/store/Navbar'
import ProductList from './Component/store/ProductList'
import Cart from './Component/store/Cart'
import User from './Component/store/User'
import Timer from './Component/store/Timer'
import Profile from './Component/store/Profile'
import Counter from './Component/store/Counter'
import Modes from './Component/store/Modes'
import Login from './Component/store/Login'
import Form from './Component/store/Form'
import Language from './Component/store/Language'



const App = () => {
  return (
   
    <BrowserRouter>
       <Navbar/>
        <Routes>
          <Route path ="/" element={<ProductList/>}/>
          <Route path="/cart" element={<Cart/>}/>
          <Route path='/users' element={<User/>}/>
          <Route path='/timer' element={<Timer/>}/>
          <Route path='/profile' element={<Profile/>}/>
          <Route path='/counter' element={<Counter/>}/>
          <Route path='/mode' element={<Modes/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/form' element={<Form/>}/>
          <Route path='/language' element={<Language/>}/>
        </Routes>
    </BrowserRouter>
   
  )
}

export default App

