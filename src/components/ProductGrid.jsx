import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { CartContext } from "../components/context/CartContext";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ProductGrid({ search, minPrice, maxPrice }) {

  const { addToCart } = useContext(CartContext);

  const [products, setProducts] = useState([]);

   const [filteredProducts, setFilteredProducts] = useState([]); 

  // const handleAddCart = () => {
  //   addToCart();
  //   toast.success("Product added to cart");
  // };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
  const min = Number(minPrice) || 0;
  const max = Number(maxPrice) || Infinity;

  const filtered = products.filter((p) => {

    // price filter
    const priceMatch = p.price >= min && p.price <= max;

    // search filter
    const searchMatch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category?.name?.toLowerCase().includes(search.toLowerCase());

    return priceMatch && searchMatch;

  });

  setFilteredProducts(filtered);

}, [products, minPrice, maxPrice, search]);


  const fetchProducts = async () => {
    try {
      const response = await axios.get("https://api.escuelajs.co/api/v1/products");
      setProducts(response.data);
    } catch (error) {
      console.log("Error fetching products", error);
    }
  };

  return (
    <div className="container mt-4">
      <div className="row">

        {filteredProducts.map((product) => (
          <div className="col-md-3 mb-4" key={product.id}>

            <div className="card h-100">

              <img
                src={product.images?.[0]}
                className="card-img-top p-3"
                style={{ height: "200px", objectFit: "contain" }}
                alt={product.title}
              />

              <div className="card-body">

                <h6 className="card-title">
                  {product.title.substring(0, 40)}...
                </h6>

                <p className="text-muted">
                  {product.category?.name}
                </p>

                <h5 className="text-success">${product.price}</h5>

                <button
                
                className="btn btn-primary w-100"
                onClick={() => {
                  addToCart(product); // pass the whole product object
                  toast.success("Product added to cart");
                }}
              >
                Add To Cart
              </button>

              </div>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default ProductGrid;