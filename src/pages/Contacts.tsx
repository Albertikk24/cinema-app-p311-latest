import { useNavigate } from "react-router-dom";

export const Contacts = () => {
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate("/");
  };

  const handleTgClick = () => {
    window.open("https://t.me/Albert_ikk", "_blank");
  };

  const isMobile = window.innerWidth < 800;

  const nameSize = isMobile ? "54px" : "70px";

  const buttonWidth = isMobile ? "50%" : "200px";

  return (
    <div className="d-flex flex-column align-items-center p-4 gap-3 position-relative">
      <span style={{ fontSize: nameSize }}>
        Контакты
      </span>
      <span>Альберт Иккерт</span>
      <button
        style={{ width: buttonWidth }}
        onClick={handleTgClick}
        className="btn btn-primary rounded-pill px-4"
      >
        Telegram
      </button>
      <button
        style={{ left: "10px", top: "20px" }}
        onClick={handleBackClick}
        className="back-btn"
      >
        ←
      </button>
    </div>
  );
};
