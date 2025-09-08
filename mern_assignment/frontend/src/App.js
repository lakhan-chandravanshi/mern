import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Shops from './pages/Shops';
import CreateShop from './pages/CreateShop';
import CreateProduct from './pages/CreateProduct';

function App(){
  return (
    <BrowserRouter>
      <div style={{padding:20}}>
        <nav style={{marginBottom:20}}>
          <Link to='/' style={{marginRight:10}}>Shops</Link>
          <Link to='/register' style={{marginRight:10}}>Register</Link>
          <Link to='/login' style={{marginRight:10}}>Login</Link>
          <Link to='/create-shop' style={{marginRight:10}}>Create Shop</Link>
          <Link to='/create-product' style={{marginRight:10}}>Create Product</Link>
        </nav>
        <Routes>
          <Route path='/' element={<Shops/>} />
          <Route path='/register' element={<Register/>} />
          <Route path='/login' element={<Login/>} />
          <Route path='/create-shop' element={<CreateShop/>} />
          <Route path='/create-product' element={<CreateProduct/>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
export default App;
