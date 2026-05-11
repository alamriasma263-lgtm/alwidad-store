import { useState } from "react";
import axios from "axios";

const BASE = `${import.meta.env.VITE_SERVER_URL}/api/product`;

export default function ProductRegister() {

  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const [price, setPrice] = useState(0);
  const [stock, setStock] = useState(0);

  const [msg, setMsg] = useState("");

  const handleRegister = async () => {

    try {

      const res = await axios.post(
        `${BASE}/create`,
        {
          product_id: Number(id),
          name,
          price: Number(price),
          stock: Number(stock),
          picture_link: link
        }
      );

      setMsg(res.data.message);

      setId("");
      setName("");
      setPrice(0);
      setStock(0);
      setLink("");

    } catch (error) {

      setMsg(
        error.response?.data?.message ||
        "Error creating product"
      );

    }
  };

  return (
    <div className="d-flex justify-content-center mt-5">

      <div className="card shadow p-4" style={{ width: "400px" }}>

        <h4 className="text-center mb-4">
          Register Product
        </h4>

        <input
          value={id}
          className="form-control mb-2"
          placeholder="Product ID"
          onChange={(e)=>setId(e.target.value)}
        />

        <input
          value={name}
          className="form-control mb-2"
          placeholder="Product Name"
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          value={price}
          type="number"
          className="form-control mb-2"
          placeholder="Price"
          onChange={(e)=>setPrice(e.target.value)}
        />

        <input
          value={stock}
          type="number"
          className="form-control mb-2"
          placeholder="Stock"
          onChange={(e)=>setStock(e.target.value)}
        />

        <input
          value={link}
          className="form-control mb-2"
          placeholder="Image Link"
          onChange={(e)=>setLink(e.target.value)}
        />

        <button
          className="btn btn-dark w-100"
          onClick={handleRegister}
        >
          Register Product
        </button>

        {msg && (
          <p className="mt-3 text-center">
            {msg}
          </p>
        )}

      </div>

    </div>
  );
}