import React, { useEffect, useState } from "react";
import axios from "axios";

const ProductListAdmin = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  // 📥 GET ALL PRODUCTS
  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:3001/api/product/getAllProducts");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // 🔍 SEARCH
  const handleSearch = async () => {
    const res = await axios.get(
      `http://localhost:3001/api/product/search?q=${search}`
    );
    setProducts(res.data);
  };

  // ❌ DELETE
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/api/product/delete/${id}`);
      alert("Deleted successfully ✅");
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Delete failed ❌");
    }
  };

  // ✏️ UPDATE
  const handleUpdate = async (id) => {
    const newName = prompt("Enter new product name:");
    const newPrice = prompt("Enter new price:");

    if (!newName || !newPrice) return;

    try {
      await axios.put(`http://localhost:3001/api/product/update/${id}`, {
        name: newName,
        price: Number(newPrice),
      });

      alert("Updated successfully ✅");
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Update failed ❌");
    }
  };

  return (
    <div className="container-fluid bg-white p-5">
      <h2 className="text-center mb-4">Product List (Admin)</h2>

      {/* 🔍 SEARCH BAR */}
      <div className="text-center mb-4">
        <input
          type="text"
          placeholder="Search perfume..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="form-control w-50 d-inline"
        />
        <button className="btn btn-dark m-2" onClick={handleSearch}>
          Search
        </button>
        <button className="btn btn-secondary m-2" onClick={fetchProducts}>
          Reset
        </button>
      </div>

      <div className="row">
        {products.map((product) => (
          <div className="col-md-3 mb-4" key={product.product_id}>
            <div className="card shadow-sm h-100">

              <img
                src={product.picture_link}
                alt={product.name}
                style={{ height: "200px", objectFit: "cover" }}
              />

              <div className="card-body text-center">
                <h5>{product.name}</h5>
                <p className="text-success fw-bold">${product.price}</p>
                <p>Stock: {product.stock}</p>

                <button
                  className="btn btn-warning m-2"
                  onClick={() => handleUpdate(product.product_id)}
                >
                  Update
                </button>

                <button
                  className="btn btn-danger m-2"
                  onClick={() => handleDelete(product.product_id)}
                >
                  Delete
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductListAdmin;