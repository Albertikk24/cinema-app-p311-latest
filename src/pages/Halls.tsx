import { useNavigate } from "react-router-dom";
import { useFilmStore } from "../FilmStore";
import { HALLS } from "../lib/data";
import type { Hall } from "../lib/type";
import "./halls.css";
import { Background } from "./background";

export const Halls = () => {
  const { selectedFilm, setHall } = useFilmStore();

  const navigate = useNavigate();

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

  return (
    <div className="d-flex flex-column gap-3 align-items-center halls-container">
      <Background />
        <button
          style={{ left: "10px", top: "10px" }}
          onClick={handleBackClick}
          className="back-btn"
        >
          ←
        </button>
        <button
          style={{ right: "10px", top: "10px" }}
          onClick={handleCloseClick}
          className="back-btn"
        >
          🗙
        </button>
      <div className="my-1" ></div>
      <span className="display-5 text-center w-100 my-5 px-3 " >{selectedFilm?.name}</span>
      <span className="display-5 text-center w-100 px-3 " >Выберите зал</span>
      <div className="d-flex flex-column justify-content-start gap-2 w-100 px-5">
        {HALLS.map((h) => (
          <button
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
