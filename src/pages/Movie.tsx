import { useNavigate } from "react-router-dom";
import { useFilmStore } from "../FilmStore";
import "./movie.css";
import { Background } from "../components/background";
import { useState } from "react";
import type { MovieCast } from "../lib/type";
import { useIsMobile } from "../hooks/useMediaQuery";

export const Movie = () => {
  const { selectedFilm, setFilm } = useFilmStore();
  const [selectedActor, setActor] = useState<MovieCast | null>(null);
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  // Проверка на null
  if (!selectedFilm) {
    navigate("/movieslist");
    return null;
  }

  const handleBackClick = () => {
    navigate("/movieslist");
    setFilm(null);
  };

  const handleBookingClick = () => {
    navigate("/halls");
  };

  const imageContainerWidth = isMobile ? "100%" : "50%";
  const nameSize = isMobile ? "20px" : "26px";
  const textSize = isMobile ? "14px" : "18px";

  return (
    <div className="d-flex flex-column gap-4 align-items-center movie-container">
      <Background />
      <button
        style={{ position: "absolute", left: "10px", top: "10px" }}
        onClick={handleBackClick}
        className="back-btn shadow-sm"
        aria-label="Назад"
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
          <img
            width="100%"
            src={selectedFilm.imagePath}
            alt={selectedFilm.name}
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://picsum.photos/id/100/200/300";
            }}
          />

          <div
            style={{ right: "5px", top: "5px" }}
            className="position-absolute d-flex flex-column align-items-center justify-content-center"
          >
            <svg
              width="48"
              height="48"
              fill="currentColor"
              className="bi bi-star-fill text-warning"
              viewBox="0 0 16 16"
            >
              <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
            </svg>

            <span
              style={{ fontSize: "18px" }}
              className="fw-bold position-absolute mt-1 text-dark"
            >
              {selectedFilm.rating}
            </span>
          </div>
        </div>

        <div className={`d-flex flex-column gap-2 ${isMobile ? "" : "w-50"}`}>
          <span style={{ fontSize: nameSize }} className="text-center w-100 fw-bold">
            {selectedFilm.name}
          </span>

          <span style={{ fontSize: textSize }} className="w-100 text-center text-secondary">
            {selectedFilm.description}
          </span>
          {!isMobile && selectedFilm.filmType === "сейчас" && (
            <span className="display-1 text-success text-center fw-bold">
              {selectedFilm.pricePerTicket} ₽
            </span>
          )}
        </div>
      </div>

      {/* Режиссёр */}
      <div
        style={{ overflowX: "scroll", width: isMobile ? "100%" : "50%" }}
        className="d-flex flex-row gap-2 px-2 pb-2 align-items-center"
      >
        <span className="fw-bold">Режиссёр:</span>
        <button
          onClick={() => setActor(selectedFilm.director)}
          style={{ fontSize: "14px" }}
          className="m-0 p-0 text-light btn btn-outline-danger rounded-pill px-3"
        >
          {selectedFilm.director.firstName} {selectedFilm.director.lastName}
        </button>
      </div>

      {/* Актёры */}
      <div
        style={{
          overflowX: isMobile ? "scroll" : "hidden",
          width: isMobile ? "100%" : "50%",
          flexWrap: isMobile ? "nowrap" : "wrap",
        }}
        className="d-flex flex-row gap-2 px-2 pb-2 align-items-center"
      >
        <span className="fw-bold">Актёры:</span>
        <div className="d-flex flex-row gap-2 flex-wrap">
          {selectedFilm.cast.map((a, i) => (
            <button
              onClick={() => setActor(a)}
              key={`${i}-${a.id}`}
              style={{ fontSize: "14px" }}
              className="btn btn-outline-primary rounded-pill px-3 text-light"
            >
              {a.firstName} {a.lastName}
            </button>
          ))}
        </div>
      </div>

      {/* Цена на мобилке */}
      {isMobile && selectedFilm.filmType === "сейчас" && (
        <span className="display-1 text-success fw-bold my-3">
          {selectedFilm.pricePerTicket} ₽
        </span>
      )}

      {/* Кнопка бронирования */}
      <button
        disabled={selectedFilm.filmType !== "сейчас"}
        style={{
          bottom: "30px",
          left: "50%",
          transform: "translateX(-50%)",
          textTransform: "uppercase",
          backgroundColor: selectedFilm.filmType === "сейчас" ? "#0d6efd" : "rgba(153, 153, 153, 0.28)",
          transition: "all 0.3s ease",
          padding: "12px 32px",
          fontSize: "18px",
          fontWeight: "bold",
        }}
        onClick={handleBookingClick}
        className="btn rounded-pill px-5 position-absolute"
      >
        {selectedFilm.filmType === "сейчас" && "🎬 Забронировать"}
        {selectedFilm.filmType === "скоро" && "⏳ Скоро в прокате"}
      </button>

      {/* Модальное окно с информацией об актёре/режиссёре */}
      {selectedActor && (
        <div
          onClick={() => setActor(null)}
          style={{ backgroundColor: "rgba(0, 0, 0, 0.95)" }}
          className="position-absolute w-100 h-100 px-3 d-flex flex-column gap-2 align-items-center justify-content-center"
          role="dialog"
          style={{ zIndex: 1000 }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-dark p-4 rounded-4 d-flex flex-column gap-3 w-100 mx-3"
            style={{ maxWidth: "500px", maxHeight: "80vh", overflowY: "auto" }}
          >
            <div className="d-flex flex-row w-100 justify-content-between align-items-center mb-2">
              <div className="d-flex flex-row gap-3 align-items-center">
                {selectedActor.photoUrl && (
                  <img
                    src={selectedActor.photoUrl}
                    alt={`${selectedActor.firstName} ${selectedActor.lastName}`}
                    style={{ width: "60px", height: "60px", borderRadius: "30px", objectFit: "cover" }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                )}
                <span className="fs-3 fw-bold">
                  {selectedActor.firstName} {selectedActor.lastName}
                </span>
              </div>
              <button
                className="btn btn-close btn-close-white"
                onClick={() => setActor(null)}
                aria-label="Закрыть"
              />
            </div>

            <div className="d-flex flex-column gap-2">
              <div className="d-flex flex-row gap-2 align-items-center">
                <span className="text-secondary">Возраст:</span>
                <span className="text-light fw-bold">{selectedActor.age} лет</span>
              </div>
              
              {selectedActor.biography && (
                <div className="d-flex flex-column gap-1 mt-2">
                  <span className="text-secondary">📖 Биография:</span>
                  <span className="text-light lh-base" style={{ fontSize: "14px" }}>
                    {selectedActor.biography}
                  </span>
                </div>
              )}

              {selectedActor.awards && selectedActor.awards.length > 0 && (
                <div className="d-flex flex-column gap-1 mt-2">
                  <span className="text-secondary">🏆 Награды:</span>
                  <div className="d-flex flex-wrap gap-2">
                    {selectedActor.awards.map((award) => (
                      <span key={award.id} className="badge bg-warning text-dark">
                        {award.name} ({award.year})
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};