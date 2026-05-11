import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Header() {
  const { role } = useSelector((state) => state.auth);

  return (
    <div
      style={{
        width: "100%",
        background: "linear-gradient(135deg, #fcefee, #fffaf5)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        borderBottom: "1px solid #f3d9d9",
        backdropFilter: "blur(10px)",
      }}
    >
      {/* Logo */}
      <div style={{ textAlign: "center", padding: "18px 0" }}>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "#b76e79",
            letterSpacing: "2px",
            margin: 0,
          }}
        >
          🌸 Alwidad Store
        </h2>

        
      </div>

      {/* Navigation */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          paddingBottom: "14px",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {/* CUSTOMER */}
        {role === "customer" && (
          <nav className="nav gap-3">
            <Link className="nav-link perfume-link" to="/clist">
              🌷 Perfumes
            </Link>

            <Link className="nav-link perfume-link" to="/cart">
              🛒 Cart
            </Link>

            <Link className="nav-link text-danger" to="/">
              Logout
            </Link>
          </nav>
        )}

        {/* ADMIN */}
        {role === "admin" && (
          <nav className="nav gap-3">
            <Link className="nav-link perfume-link" to="/alist">
              📦 Products
            </Link>

            <Link className="nav-link perfume-link" to="/register">
              ➕ Add Perfume
            </Link>

            <Link className="nav-link text-danger" to="/">
              Logout
            </Link>
          </nav>
        )}
      </div>
    </div>
  );
}