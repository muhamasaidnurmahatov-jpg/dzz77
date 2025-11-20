import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h1>Главная страница</h1>

      <button onClick={() => navigate("/about")}>
        Перейти на О нас
      </button>

      <br /><br />

      <button onClick={() => navigate("/contacts")}>
        Перейти на Контакты
      </button>
    </div>
  );
}
