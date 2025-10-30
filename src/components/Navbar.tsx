import { NavLink } from "react-router-dom";

export default function Navbar() {
  const activeStyle = { fontWeight: "bold", color: "red" };

  return (
    <nav style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
      <NavLink to="/" style={({ isActive }) => (isActive ? activeStyle : {})}>
        Trang chủ
      </NavLink>
      <NavLink
        to="/posts/create"
        style={({ isActive }) => (isActive ? activeStyle : {})}
      >
        Viết bài
      </NavLink>
    </nav>
  );
}
