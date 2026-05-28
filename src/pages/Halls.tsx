import { useNavigate } from "react-router-dom";
import { useFilmStore } from "../FilmStore";
import { HALLS } from "../lib/data";
import type { Hall } from "../lib/type";
import "./halls.css";
import { Background } from "../components/background";
import { useIsMobile } from "../hooks/useMediaQuery";

export const Halls = () => {
  const { selectedFilm, setHall } = useFilmStore();
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  // Проверка на null
  if (!selectedFilm) {
    navigate("/movieslist");
    return null;
  }

  const handleBackClick = () => {
    navigate("/movie");
  };

  const handleCloseClick = () => {
    navigate("/");
  };

  const handleHallClick = (h: Hall) => {
    setHall(h);
    navigate("/datetime");
  };

  const nameSize = isMobile ? "20px" : "26px";
  const textSize = isMobile ? "14px" : "20px";
  const buttonWidth = isMobile ? "80%" : "250px";

  return (
    <div className="d-flex flex-column gap-3 align-items-center halls-container">
      <Background />
      <button
        style={{ position: "absolute", left: "10px", top: "10px" }}
        onClick={handleBackClick}
        className="back-btn"
      >
        ←
      </button>
      <button
        style={{ position: "absolute", right: "10px", top: "10px" }}
        onClick={handleCloseClick}
        className="back-btn"
      >
        🗙
      </button>
      <div className="my-4"></div>
      <span
        style={{ fontSize: nameSize }}
        className="text-center px-3 text-wrap lh-1"
      >
        {selectedFilm.name}
      </span>
      <span style={{ fontSize: textSize }} className="text-center px-3">
        Выберите зал
      </span>
      <div
        style={{
          overflowY: "scroll",
          flexWrap: isMobile ? "inherit" : "wrap",
          width: isMobile ? "100%" : "50%"
        }}
        className="mt-5 d-flex flex-column justify-content-start align-items-center gap-3 w-100 px-5 flex-md-row justify-content-md-center"
      >
        {HALLS.map((h) => (
          <button
            style={{ width: buttonWidth }}
            key={h.name}
            onClick={() => handleHallClick(h)}
            className="btn btn-outline-light p-4 rounded-5"
          >
            {h.name}
          </button>
        ))}
      </div>
    </div>
  );
};