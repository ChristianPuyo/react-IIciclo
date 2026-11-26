import { useState } from 'react';
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom';
import Home from './pages/Home'; //coment
import Products from './pages/Products';
import About from './pages/About';
import Contact from './pages/Contact';
import Navbar from './components/NavBar';
import Login from './pages/Login';

function App(){
  //Estado que indica si el usuario inició sesión
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  

  return(
    <BrowserRouter>
       {/*Mostrar el navbar solo si el usuario está autenticado*/}
      {isAuthenticated && (
       <Navbar/>
      )}
      <Routes>
        <Route 
          path='/' 
          element={
            isAuthenticated
            ? <Navigate to="/products" />
            : <Login setIsAuthenticated={setIsAuthenticated}/>
          } />
        <Route
          path='/products'
          element={
            isAuthenticated
            ? <Products />
            : <Navigate to="/" />
          }
        />
        <Route 
          path='/about'
          element={
            isAuthenticated
            ? <About />
            : <Navigate to="/" />
          }
        />
        <Route 
          path='/contact'
          element={
            isAuthenticated
            ? <Contact />
            : <Navigate to="/" />
          }
        />
        <Route 
          path='*'
          element = {<Navigate to="/" />}
        />
      </Routes>
    </BrowserRouter>
  )
}
export default App;