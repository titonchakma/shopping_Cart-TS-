import {Route, createBrowserRouter, createRoutesFromElements,RouterProvider} from 'react-router-dom';
import HomePage from './pages/HomePage';
import Store from './pages/Store';
import About from './pages/About';
import Layout from './layout/Layout';
import { ShoppingCartProvider } from './context/ShoppingCartContext';

import './App.css'
function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout/>}>
        <Route path="/" element={<HomePage/>} />
        <Route path="/store" element={<Store/>} />
        <Route path="/about" element={<About/>} />
      </Route>
    )
  );

  return (
    <ShoppingCartProvider>
      <RouterProvider router={router} />
    </ShoppingCartProvider>
    
  )
}

export default App
