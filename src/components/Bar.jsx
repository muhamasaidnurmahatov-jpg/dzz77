import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: 10, background: "#fff" }}>
      <Link to="/" style={{ marginRight: 15 }}>Главная</Link>
      <Link to="/about" style={{ marginRight: 15 }}>О нас</Link>
      <Link to="/contacts">Контакты</Link>
    </nav>
  );
}
