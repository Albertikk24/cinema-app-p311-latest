import { useNavigate } from "react-router-dom";
import { useFilmStore } from "../FilmStore";
import "./movie.css";
import { Background } from "./background";
import { useState } from "react";
import type { MovieCast } from "../lib/type";

export const Movie = () => {
  const { selectedFilm, setFilm } = useFilmStore();

  const [selectedActor, setActor] = useState<MovieCast | null>(null);

  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate("/movieslist");
    setFilm(null);
  };

  const handleBookingClick = () => {
    navigate("/halls");
  };

  const isMobile = window.innerWidth < 800;

  const imageContainerWidth = isMobile ? "100%" : "50%";

  const nameSize = isMobile ? "20px" : "26px";

  const textSize = isMobile ? "14" : "18";

  return (
    <div className="d-flex flex-column gap-4 align-items-center movie-container">
      <Background />
      <button
        style={{ left: "10px", top: "10px" }}
        onClick={handleBackClick}
        className="back-btn shadow-sm"
      >
        ←
      </button>

      <div
        style={{ width: imageContainerWidth }}
        className="d-flex flex-column gap-4 align-items-center flex-md-row align-items-md-start mt-5"
      >
        <div
          style={{ height: "300px", width: "225px" }}
          className="rounded-4 overflow-hidden shadow position-relative"
        >
          <img width={"100%"} src={selectedFilm?.imagePath} />

          <div
            style={{ right: "5px", top: "5px" }}
            className="position-absolute position-relative d-flex flex-column align-items-center justify-content-center"
          >
            <svg
              width="48"
              height="48"
              fill="currentColor"
              className="bi bi-star-fill text-danger"
              viewBox="0 0 16 16"
            >
              <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
            </svg>

            <span
              style={{ fontSize: "18px" }}
              className="fw-bold position-absolute mt-1"
            >
              {selectedFilm?.rating}
            </span>
          </div>
        </div>

        <div className={`d-flex flex-column gap-2 ${isMobile ? "" : "w-50"} `}>
          <span style={{ fontSize: nameSize }} className="text-center w-100 ">
            {selectedFilm?.name}
          </span>

          <span style={{ fontSize: textSize }} className="w-100 text-center">
            {selectedFilm?.description}
          </span>
          {!isMobile && selectedFilm?.filmType === "сейчас" && (
            <span className="display-1 text-info text-center">
              {selectedFilm?.pricePerTicket} ₽
            </span>
          )}
        </div>
      </div>

      <div
        style={{ overflowX: "scroll", width: isMobile ? "100%" : "50%" }}
        className="d-flex flex-row gap-1 px-2 pb-2"
      >
        <span>Режиссер: </span>

        <button
          onClick={() => setActor(selectedFilm?.director ?? null)}
          style={{ fontSize: "14px" }}
          className="m-0 p-0 text-light btn btn-outline-danger rounded-pill px-3 "
        >
          {selectedFilm?.director.firstName +
            " " +
            selectedFilm?.director.lastName}
        </button>
      </div>
      <div
        style={{
          overflowX: isMobile ? "scroll" : "hidden",
          width: isMobile ? "100%" : "50%",
          flexWrap: isMobile ? "nowrap" : "wrap",
        }}
        className="d-flex flex-row gap-1 px-2 pb-2"
      >
        <span>Актеры: </span>
        {selectedFilm?.cast.map((a, i) => (
          <button
            onClick={() => setActor(a)}
            key={i + "-" + a.id}
            style={{ fontSize: "14px" }}
            className="m-0 p-0 btn btn-outline-primary rounded-pill px-3 text-light text-nowrap"
          >
            {a.firstName + " " + a.lastName}
          </button>
        ))}
      </div>
      {isMobile && selectedFilm?.filmType === "сейчас" && (
        <span className="display-1 text-info">
          {selectedFilm?.pricePerTicket} ₽
        </span>
      )}
      <button
        disabled={selectedFilm?.filmType !== "сейчас"}
        style={{
          bottom: "30px",
          textTransform: "uppercase",
          backgroundColor: "rgba(153, 153, 153, 0.28)",
        }}
        onClick={handleBookingClick}
        className="btn rounded-pill px-4 position-absolute"
      >
        {selectedFilm?.filmType === "сейчас" && "Забронировать"}
        {selectedFilm?.filmType === "скоро" && "Скоро в прокате"}
      </button>
      {selectedActor && (
        <div
          onClick={() => setActor(null)}
          style={{ backgroundColor: "rgba(1, 1, 1, 0.7)" }}
          className="position-absolute w-100 h-100 px-3 d-flex flex-column gap-2 align-items-center justify-content-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-dark p-3 rounded-3 d-flex flex-column gap-2 w-100 mx-3"
          >
            <div className="d-flex flex-row w-100 justify-content-between mb-3">
              <span>
                {selectedActor.firstName + " " + selectedActor.lastName}
              </span>

              <button
                className="btn btn-close"
                onClick={() => setActor(null)}
              ></button>
            </div>

            <span>Возраст: {selectedActor.age}</span>
          </div>
        </div>
      )}
    </div>
  );
};
