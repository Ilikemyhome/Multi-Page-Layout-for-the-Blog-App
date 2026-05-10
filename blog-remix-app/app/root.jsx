import { Outlet, Link } from "react-router";

export default function RootLayout() {
  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <nav
        style={{
          padding: "20px",
          background: "#f0f0f0",
          display: "flex",
          gap: "20px"
        }}
      >
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>

      <main style={{ padding: "20px" }}>
        <Outlet />
      </main>
    </div>
  );
}
