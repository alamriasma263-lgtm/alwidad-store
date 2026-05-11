import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../features/cartSlice";

const ProductListCustomer = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const userId = useSelector((state) => state.auth.userId);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3001/api/product/getAllProducts"
        );
        setProducts(res.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product) => {
    if (!userId) {
      alert("Please login first");
      return;
    }

    dispatch(
      addToCart({
        userId,
        productId: product.product_id,
        name: product.name,
        price: product.price,
      })
    );
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ backgroundColor: "#fffaf7", minHeight: "100vh", padding: "30px" }}>
      
      {/* Title */}
      <h2 style={{ textAlign: "center", color: "#b76e79", marginBottom: "20px" }}>
        🌸 Perfume Collection
      </h2>

      {/* Search */}
      <div style={{ textAlign: "center", marginBottom: "25px" }}>
        <input
          type="text"
          placeholder="Search perfumes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "20px",
            border: "1px solid #e6d6d6",
            outline: "none",
          }}
        />
      </div>

      {/* Products Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredProducts.map((product) => (
          <div
            key={product.product_id}
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "15px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
              overflow: "hidden",
              transition: "0.3s",
            }}
          >
            {/* Image */}
            <img
              src={product.picture_link}
              alt={product.name}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
              }}
            />

            {/* Info */}
            <div style={{ padding: "15px", textAlign: "center" }}>
              <h5 style={{ color: "#b76e79", margin: "10px 0" }}>
                {product.name}
              </h5>

              <p style={{ margin: "5px 0", color: "#444" }}>
                💰 ${product.price}
              </p>

              <p style={{ margin: "5px 0", color: "#777" }}>
                Stock: {product.stock}
              </p>

              {/* Button */}
              <button
                onClick={() => handleAddToCart(product)}
                style={{
                  marginTop: "10px",
                  padding: "8px 15px",
                  border: "none",
                  borderRadius: "20px",
                  backgroundColor: "#b76e79",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductListCustomer;