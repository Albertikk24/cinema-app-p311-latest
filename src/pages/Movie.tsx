import { useNavigate } from "react-router-dom";
import { useFilmStore } from "../FilmStore";
import "./movie.css";
import { Background } from "./background";
export const Movie = () => {
  const { selectedFilm, setFilm } = useFilmStore();

  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate("/movieslist");
    setFilm(null);
  };

  const handleBookingClick = () => {
    navigate("/halls");
  };

  return (
    <div className="d-flex flex-column gap-4 align-items-center movie-container ">
      <Background />
      <button
        style={{ left: "10px", top: "20px" }}
        onClick={handleBackClick}
        className="back-btn"
      >
        ←
      </button>

      <div
        style={{ height: "320px", width: "225px" }}
        className="mt-5 rounded-4 overflow-hidden shadow position-relative"
      >
        <img width={"100%"} src={selectedFilm?.imagePath} />
        <div style={{ right: "5px", top: "5px" }} className="position-absolute">
          <svg
            width="40"
            height="40"
            fill="currentColor"
            className="bi bi-star-fill text-danger"
            viewBox="0 0 16 16"
          >
            <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
          </svg>
        </div>
        <span
          style={{ right: "19px", top: "11px", fontSize: "20px" }}
          className="position-absolute fw-bold"
        >
          {selectedFilm?.rating}
        </span>
      </div>

      <span className="display-3 text-center w-100 px-3">
        {selectedFilm?.name}
      </span>

      <div>
        <span className="display-3 text-center w-100 px-3">
          {selectedFilm?.name}
        </span>
      </div>

      <div
        style={{
          overflowX: "scroll",
        }}
        className="d-flex flex-row gap-1 w-100 ps-2 pb-2"
      >
        <span>Режиссёр:</span>
        <button
          style={{
            fontSize: "14px",
          }}
          className="m-0 p-0 text-light btn btn-outline-danger rounded-pill px-3"
        >
          {selectedFilm?.director.lastName}
        </button>
      </div>

      <div
        style={{
          overflowX: "scroll",
        }}
        className="d-flex flex-row gap-1 w-100 px-2 pb-2"
      >
        <span>Актёры:</span>
        {selectedFilm?.cast.map((a, i) => (
          <button
            key={i + "-" + a.id}
            style={{
              fontSize: "14px",
            }}
            className="m-0 p-0 btn btn-outline-primary rounded-pill px-3 text-light"
          >
            {a.lastName}
          </button>
        ))}
      </div>

      <span className="w-100 px-5 text-center">
        {selectedFilm?.description}
      </span>
      {selectedFilm?.filmType === "сейчас" && (
        <span className="fs-1 fw-bold text-info">
          {selectedFilm?.pricePerTicket} ₽
        </span>
      )}

      <button
        disabled={selectedFilm?.filmType !== "сейчас"}
        style={{
          bottom: "30px",
          textTransform: "uppercase",
          backgroundColor: "rgba(97, 34, 157, 0.64)",
        }}
        onClick={handleBookingClick}
        className="btn rounded-pill px-4 position-absolute"
      >
        {selectedFilm?.filmType === "сейчас" && "Забронировать"}
        {selectedFilm?.filmType === "скоро" && "Скоро в прокате"}
      </button>
    </div>
  );
};
