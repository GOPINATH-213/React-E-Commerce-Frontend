import './App.css';
import Footer from './Components/Footer';
import Header from './Components/Header';
import Home from './Pages/Home';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProductsDetails from './Pages/ProductsDeatils';
import { useState } from 'react';
import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Cart from './Pages/Cart';

function App() {

  const [cardItems, setCardItems] = useState([]);

  return (
    <div className="App">
      <Router>
        <div>
          <ToastContainer position='bottom-left' theme='dark'/>
          <Header cardItems={cardItems}/>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/search' element={<Home />} />
            <Route path='/products/:id' element={<ProductsDetails cardItems={cardItems} setCardItems={setCardItems}/>} />
            <Route path='/cart' element={<Cart cardItems={cardItems} setCardItems={setCardItems}/>} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </div>
  );
}

export default App;
