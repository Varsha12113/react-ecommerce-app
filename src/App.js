
import { useState } from "react";
import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import { CartProvider } from "./components/context/CartContext.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Cart from "./components/Cart";

function App() {

  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  return (
    <>
    <CartProvider>
        <Router>
      <Header
        setSearch={setSearch}
        setMinPrice={setMinPrice}
        setMaxPrice={setMaxPrice}
      />
       <Routes>
       <Route
            path="/"
            element={
              <ProductGrid
                search={search}
                minPrice={minPrice}
                maxPrice={maxPrice}
              />
            }
          />

          {/* Cart page */}
          <Route path="/cart" element={<Cart />} />
        </Routes>
        </Router>
      </CartProvider>
    </>
  );
}

export default App;