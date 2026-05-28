import { useNavigate } from "react-router-dom";
import { ABOUT_PROJECT, TECHNOLOGIES } from "../constants";
import { useIsMobile } from "../hooks/useMediaQuery";
import { Background } from "../components/background";

export const About = () => {
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  const handleBackClick = () => {
    navigate("/");
  };

  const containerWidth = isMobile ? "90%" : "60%";
  const fontSize = isMobile ? "15px" : "18px";

  const techStack = [
    { name: "React 19", color: "#61dafb", desc: "Библиотека для создания интерфейсов" },
    { name: "TypeScript", color: "#3178c6", desc: "Типизированный JavaScript" },
    { name: "Zustand", color: "#e9b04b", desc: "Управление состоянием" },
    { name: "React Router", color: "#ca4245", desc: "Маршрутизация" },
    { name: "Bootstrap", color: "#7952b3", desc: "CSS-фреймворк" },
    { name: "Vite", color: "#646cff", desc: "Сборка проекта" },
    { name: "react-to-pdf", color: "#2d6a4f", desc: "Генерация PDF" },
  ];

  const features = [
    { icon: "🎬", title: "16+ фильмов", desc: "Большой выбор фильмов на любой вкус" },
    { icon: "🎭", title: "2 зала", desc: "Большой и маленький залы с разной вместимостью" },
    { icon: "📅", title: "Сеансы на июнь", desc: "Удобное расписание на весь месяц" },
    { icon: "💺", title: "Выбор мест", desc: "Интерактивная схема зала" },
    { icon: "💳", title: "Онлайн-оплата", desc: "Безопасная оплата картой" },
    { icon: "📄", title: "PDF-билеты", desc: "Скачивайте билеты в формате PDF" },
  ];

  return (
    <div
      style={{
        minHeight: "100dvh",
        background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)",
        position: "relative",
      }}
    >
      <Background />

      <button
        style={{
          position: "absolute",
          left: "20px",
          top: "20px",
          zIndex: 10,
        }}
        onClick={handleBackClick}
        className="back-btn"
        aria-label="Назад"
      >
        ←
      </button>

      <div
        style={{
          paddingTop: "80px",
          paddingBottom: "60px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Заголовок */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          <h1
            style={{
              fontSize: isMobile ? "42px" : "56px",
              fontWeight: "bold",
              background: "linear-gradient(135deg, #fff 0%, #0d6efd 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "16px",
            }}
          >
            О проекте
          </h1>
          <p
            style={{
              color: "#aaa",
              fontSize: "16px",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Max Cinema — современный сервис для бронирования билетов в кино
          </p>
        </div>

        {/* Описание */}
        <div
          style={{
            width: containerWidth,
            maxWidth: "800px",
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(10px)",
            borderRadius: "24px",
            padding: isMobile ? "30px 20px" : "40px",
            marginBottom: "30px",
            border: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <h2
            style={{
              fontSize: "24px",
              marginBottom: "20px",
              color: "#0d6efd",
            }}
          >
            📖 О сервисе
          </h2>
          <p
            style={{
              fontSize: fontSize,
              lineHeight: "1.6",
              color: "#ddd",
              marginBottom: "20px",
            }}
          >
            {ABOUT_PROJECT}
          </p>

          <h2
            style={{
              fontSize: "24px",
              marginTop: "30px",
              marginBottom: "20px",
              color: "#0d6efd",
            }}
          >
            ✨ Возможности
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)",
              gap: "16px",
            }}
          >
            {features.map((f, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  borderRadius: "16px",
                  padding: "16px",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.05)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <div style={{ fontSize: "32px", marginBottom: "8px" }}>{f.icon}</div>
                <h3 style={{ fontSize: "18px", marginBottom: "4px" }}>{f.title}</h3>
                <p style={{ fontSize: "13px", color: "#aaa" }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Технологии */}
        <div
          style={{
            width: containerWidth,
            maxWidth: "800px",
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(10px)",
            borderRadius: "24px",
            padding: isMobile ? "30px 20px" : "40px",
            marginBottom: "30px",
            border: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <h2
            style={{
              fontSize: "24px",
              marginBottom: "20px",
              color: "#0d6efd",
            }}
          >
            🛠️ Используемые технологии
          </h2>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "24px",
            }}
          >
            {techStack.map((tech, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: `${tech.color}20`,
                  border: `1px solid ${tech.color}`,
                  borderRadius: "50px",
                  padding: "8px 16px",
                  transition: "all 0.2s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.backgroundColor = `${tech.color}40`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.backgroundColor = `${tech.color}20`;
                }}
              >
                <span style={{ color: tech.color, fontWeight: "bold" }}>
                  {tech.name}
                </span>
                <span style={{ color: "#aaa", fontSize: "12px", marginLeft: "8px" }}>
                  {tech.desc}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.3)",
              borderRadius: "12px",
              padding: "16px",
              marginTop: "16px",
            }}
          >
            <p style={{ fontSize: "14px", color: "#aaa", marginBottom: "0" }}>
              {TECHNOLOGIES}
            </p>
          </div>
        </div>

        {/* Версия */}
        <div
          style={{
            textAlign: "center",
            fontSize: "12px",
            color: "#666",
            marginTop: "20px",
          }}
        >
          Версия 2.0.0 | © 2026 Max Cinema
        </div>
      </div>
    </div>
  );
};