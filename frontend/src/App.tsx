import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "@/components/layout/layout";
import Home from "./pages/Home";
import Products from "@/pages/Products";
import Category from "@/pages/Category";
import { CartProvider } from '@/contexts/cart-context';

function App() {
  return (
    <CartProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/manage-products" element={<Products />} />
            <Route path="/manage-category" element={<Category />} />
          </Routes>
        </Layout>
      </Router>
    </CartProvider>
  );
}

export default App;