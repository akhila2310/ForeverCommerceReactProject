import './App.css';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './Pages/Home';
import Collection from './Pages/Collection';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Header from './Component/Header';
import Footer from './Component/Footer';
import Signupform from './Pages/Signupform';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import Deliveryinfo from './Pages/Deliveryinfo';
import OrdersPage from './Pages/OrderPage';
import { ToastContainer } from 'react-toastify';
import { ShopProvider } from './Context/ShopContext';
import 'react-toastify/dist/ReactToastify.css';

function Layout() {
  const location = useLocation();

  // ✅ Hide Header/Footer on signup page
  const hideLayout = location.pathname === '/signup';

  return (
    <>
      {!hideLayout && <Header />}
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signup" element={<Signupform />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/deliveryinfo" element={<Deliveryinfo />} />
        <Route path="/orderpage" element={<OrdersPage />} />
      </Routes>
      {!hideLayout && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ShopProvider>
        <Layout />
      </ShopProvider>
    </BrowserRouter>
  );
}

export default App;
