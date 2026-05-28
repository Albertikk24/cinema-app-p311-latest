import { useNavigate } from "react-router-dom";
import { Carusel } from "../components/carusel";
import { CINEMA_NAME, DESCRIPTION_TEXTS } from "../constants";
import { useState } from "react";
import { useIsMobile } from "../hooks/useMediaQuery";

export const Home = () => {
  const navigate = useNavigate();
  const [isSettingsOpen, setSettingsOpen] = useState<boolean>(false);

  const isMobile = useIsMobile();

  const nameSize = isMobile ? "54px" : "80px";
  const textWidth = isMobile ? "100%" : "30%";
  const textSize = isMobile ? "14px" : "18px";
  const buttonWidth = isMobile ? "50%" : "200px";

  const handleContactsClick = () => {
    setSettingsOpen(false);
    navigate("/contacts");
  };
  const handleAboutClick = () => {
    setSettingsOpen(false);
    navigate("/about");
  };
  const handleMoviesListClick = () => {
    setSettingsOpen(false);
    navigate("/movieslist");
  };
  const handleSettingsClick = () => {
    setSettingsOpen(!isSettingsOpen);
  };

  return (
    <div
      style={{ height: "100dvh", backgroundColor: "rgba(1,1,1,0.62)" }}
      className="d-flex flex-column align-items-center justify-content-center gap-4 text-center position-relative"
    >
      <Carusel />
      <button
        style={{ right: "10px", top: "20px" }}
        onClick={handleSettingsClick}
        className={`back-btn ${isSettingsOpen ? "bg-primary" : ""} `}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          fill="currentColor"
          className="bi bi-three-dots-vertical mt-1"
          viewBox="0 0 16 16"
        >
          <path d="M9.5 13a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m0-5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0" />
        </svg>
      </button>

      <span
        className="hypik-font px-2 lh-1"
        style={{ fontSize: nameSize, color: "rgb(0, 4, 255)" }}
      >
        {CINEMA_NAME}
      </span>

      {DESCRIPTION_TEXTS.map((t, i) => (
        <span style={{ fontSize: textSize, width: textWidth }} className="px-4 lh-1" key={i}>
          {t}
        </span>
      ))}

      <button
        onClick={handleMoviesListClick}
        className="btn btn-primary btn-lg rounded-pill mt-4"
        style={{
          textTransform: "uppercase",
          letterSpacing: "5px",
          fontWeight: "800",
          width: buttonWidth
        }}
      >
        Начать
      </button>

      {isSettingsOpen && (
        <div
          style={{ backgroundColor: "rgba(1, 1, 1, 0.7)" }}
          className="position-absolute w-100 h-100 px-3 d-flex flex-column gap-2 align-items-center justify-content-center"
          onClick={handleSettingsClick}
        >
          <div
            style={{ top: "20px", right: "40px" }}
            onClick={(e) => e.stopPropagation()}
            className="bg-dark p-2 rounded-3 d-flex flex-column gap-2 position-absolute align-items-end"
          >
            <button
              onClick={handleContactsClick}
              className="btn btn-outline-light border-0"
            >
              Контакты
            </button>
            <button
              onClick={handleAboutClick}
              className="btn btn-outline-light border-0"
            >
              О проекте
            </button>
          </div>
        </div>
      )}
    </div>
  );
};