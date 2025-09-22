export default function Page() {
  return (
    <main style={{ fontFamily: "sans-serif", padding: "20px" }}>
      {/* Navbar */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", background: "#f97316", padding: "10px 20px", borderRadius: "6px" }}>
        <h1 style={{ color: "white" }}>🛒 MyDaraz</h1>
        <nav>
          <a href="#" style={{ margin: "0 10px", color: "white", textDecoration: "none" }}>Home</a>
          <a href="#" style={{ margin: "0 10px", color: "white", textDecoration: "none" }}>Shop</a>
          <a href="#" style={{ margin: "0 10px", color: "white", textDecoration: "none" }}>Orders</a>
        </nav>
      </header>

      {/* Banner */}
      <section style={{ textAlign: "center", marginBottom: "5px" }}>
        <img
          src="d.png"
          alt="Banner"
          style={{ borderRadius: "2px", width: "100%", maxWidth: "800px" }}
        />
      </section>

      {/* Products */}
      <section>
        <h2 style={{ marginBottom: "15px" }}>🔥 Popular Products</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "15px" }}>
          
          <div style={{ border: "1px solid #ddd", borderRadius: "6px", padding: "10px", textAlign: "center" }}>
            <img src="sm.jpg" alt="Product 1" style={{ marginBottom: "10px" }} />
            <h3>Smartphone</h3>
            <p>Rs. 25,000</p>
            <button style={{ background: "#f97316", color: "white", border: "none", padding: "8px 12px", borderRadius: "4px" }}>Add to Cart</button>
          </div>

          <div style={{ border: "1px solid #ddd", borderRadius: "6px", padding: "10px", textAlign: "center" }}>
            <img src="hp.png" alt="Product 2" style={{ marginBottom: "10px" }} />
            <h3>Headphones</h3>
            <p>Rs. 3,500</p>
            <button style={{ background: "#f97316", color: "white", border: "none", padding: "8px 12px", borderRadius: "4px" }}>Add to Cart</button>
          </div>

          <div style={{ border: "1px solid #ddd", borderRadius: "6px", padding: "10px", textAlign: "center" }}>
            <img src="ww.jpg" alt="Product 3" style={{ marginBottom: "10px" }} />
            <h3>Wrist Watch</h3>
            <p>Rs. 4,800</p>
            <button style={{ background: "#f97316", color: "white", border: "none", padding: "8px 12px", borderRadius: "4px" }}>Add to Cart</button>
          </div>

          <div style={{ border: "1px solid #ddd", borderRadius: "6px", padding: "10px", textAlign: "center" }}>
            <img src="s.jpeg" alt="Product 4" style={{ marginBottom: "10px" }} />
            <h3>Shoes</h3>
            <p>Rs. 2,000</p>
            <button style={{ background: "#f97316", color: "white", border: "none", padding: "8px 12px", borderRadius: "4px" }}>Add to Cart</button>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer style={{ marginTop: "30px", textAlign: "center", fontSize: "14px", color: "#555" }}>
        © {new Date().getFullYear()} MyDaraz — All rights reserved.
      </footer>
    </main>
  )
}
