
import { useState ,useContext } from "react";
import { CartContext } from "./context/CartContext";
import { Link } from "react-router-dom";
function Header({ setSearch, setMinPrice, setMaxPrice,  }) {

    const { cartCount } = useContext(CartContext);
 
  const [searchText, setSearchText] = useState("");
   const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchText(value);
    setSearch(value);
  }; 

  const handleMin = (e) => {
    const value = e.target.value;
    setMin(value);
    setMinPrice(value);
  };

  const handleMax = (e) => {
    const value = e.target.value;
    setMax(value);
    setMaxPrice(value);
  };

  return (
    <header
      style={{
        backgroundColor: "#484b50",
        padding: "15px 0",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
      }}
    >
      <div
        style={{
          width: "90%",
          margin: "auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}
      >
        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search products by title or category..."
          value={searchText}
          onChange={handleSearch}
          style={{
            width: "350px",
            padding: "8px 15px",
            borderRadius: "25px",
            border: "none",
            outline: "none",
            fontSize: "14px"
          }}
        />

        {/* Logo */}
        <h2
          style={{
            color: "white",
            fontWeight: "bold",
            letterSpacing: "1px",
            margin: 0
          }}
        >
          MyStore
        </h2>
         <div
        style={{
           color: "white",
          padding: "8px 15px",
          borderRadius: "20px",
          fontWeight: "bold"
        }}
          > <Link to="/cart" 
          style={{ textDecoration: "none", color: "white" }}
          >
          🛒 Cart : {cartCount}
        </Link>
      </div>
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>

  
  {/* Price Slider */}
  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>

    <span style={{ color: "white" }}>Max Price</span>

    <input
      type="range"
      min="0"
      max="1000"
      value={max}
      onChange={(e) => {
        setMax(e.target.value);
        setMaxPrice(e.target.value);
      }}
      style={{ width: "150px" }}
    />

    <span style={{ color: "white" }}>${max}</span>

  </div>

</div>
      </div>
       
      
    </header>
  );
}

export default Header;