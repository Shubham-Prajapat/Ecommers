import './App.css';
// import CustomTodo from './Components/CustomTodo';
// import Productlist from './Components/Productlist';
// import Todolist from './Components/Todolist';
import Navbar from './Components/Navbar'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import About from './Components/About';
import Home from './Components/Home';
import Service from './Components/Service';
import Faq from './Components/Faq';
import Footer from './Components/Footer';
import Productpage from './Components/Productpage';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import CartProvider from "./Components/CartContext";
import CartPage from './Components/Cart';
import Account from './Components/Account';
function App() {
  return (
    <CartProvider>

    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path='/faq' element={<Faq />} />
        <Route path="/product/:id" element={<Productpage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path='/account' element={<Account/>} />
      </Routes>
      <Footer />
    </BrowserRouter>
    
    </CartProvider>

    
  );
}

export default App;
