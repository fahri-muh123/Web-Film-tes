import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar';
import './index.css';
import Home from './pages/Home';
import Products from "./pages/Products";
import Pria from "./pages/Pria";
import Footer from './components/Footer';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      {/* <SearchResults /> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/men" element={<Pria />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
