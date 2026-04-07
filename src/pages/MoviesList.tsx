import { useNavigate } from "react-router-dom";
import { MOVIES } from "../lib/data";
import { useFilmStore } from "../FilmStore";
import { useState } from "react";
import "./movie-list.css";
import type { Movie } from "../lib/type";
import { Background } from "./background";

export const MoviesList = () => {
  const [filmName, setFilmName] = useState<string>("");
  const [isSettingsOpen, setSettingsOpen] = useState<boolean>(false);
  const { setFilm, setBgAnimated, setBgFilm, isBgFilmOn, isBgAnimated } =
    useFilmStore();
  const navigate = useNavigate();
  const handleBackClick = () => {
    navigate("/");
  };
  const handleSettingsClick = () => {
    setSettingsOpen(!isSettingsOpen);
  };

  const handleSearchFilmChange = (fn: string) => {
    setFilmName(fn);
  };

  const isMobile = window.innerWidth < 800;

  const searchWidth = isMobile ? "85%" : "25%";

  return (
    <div className="d-flex flex-column gap-1 align-items-center h-100 movies-list-container">
      <Background />
      <button
        style={{ left: "10px", top: "20px" }}
        onClick={handleBackClick}
        className="back-btn"
      >
        ←
      </button>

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

      <span className="fw-bold fs-4 my-4">Выберите фильм</span>

      <input
        style={{ width: searchWidth, backgroundColor: "rgba(54,54,54,0.2)" }}
        className="form-control mb-4"
        type="text"
        placeholder="Введите название фильма"
        onChange={(e) => handleSearchFilmChange(e.target.value)}
        value={filmName}
      />

      <MovieCollection
        text="Сейчас в прокате"
        setFilm={setFilm}
        filmName={filmName}
        movies={MOVIES.filter((m) => m.filmType === "сейчас")}
      />
      <MovieCollection
        text="Скоро выйдут"
        setFilm={setFilm}
        filmName={filmName}
        movies={MOVIES.filter((m) => m.filmType === "скоро")}
      />

      {isSettingsOpen && (
        <div
          style={{ backgroundColor: "rgba(1, 1, 1, 0.7)" }}
          className="position-absolute w-100 h-100 px-3 d-flex flex-column gap-2 align-items-center justify-content-center"
          onClick={handleSettingsClick}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-dark p-3 rounded-3 d-flex flex-column gap-2"
          >
            <div className="d-flex flex-row w-100 justify-content-between mb-3">
              <span>Настройки</span>
              <button
                className="btn btn-close"
                onClick={handleSettingsClick}
              ></button>
            </div>
            <div className="form-check form-switch">
              <input
                checked={isBgFilmOn}
                className="form-check-input"
                type="checkbox"
                onChange={(e) => setBgFilm(e.target.checked)}
              />
              <span>Изображение фильма на фон</span>
            </div>
            <div className="form-check form-switch">
              <input
                checked={isBgAnimated}
                className="form-check-input"
                type="checkbox"
                onChange={(e) => setBgAnimated(e.target.checked)}
              />
              <span>Анимация фона</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface MovieButtonProps {
  filmName: string;
  imagePath: string;
  onClick: () => void;
}

const MovieButton = ({ imagePath, filmName, onClick }: MovieButtonProps) => {
  const navigate = useNavigate();

  const handleMovieClick = () => {
    navigate("/movie");
    onClick();
  };

  return (
    <div
      style={{ width: "105px" }}
      className="d-flex flex-column lh-1 align-items-center gap-2 text-center"
    >
      <div
        onClick={handleMovieClick}
        style={{ minWidth: "100px", height: "130px", overflow: "hidden" }}
        className="rounded-3 position-relative d-flex flex-column aling-items-center justify-content-center"
      >
        <img width={"100%"} className="position-absolute" src={imagePath} />
      </div>
      <span style={{ fontSize: "12px" }}>{filmName}</span>
    </div>
  );
};

interface MovieCollectionProps {
  text: string;
  filmName: string;
  movies: Movie[];
  setFilm: (f: Movie | null) => void;
}

const MovieCollection = ({
  text,
  filmName,
  setFilm,
  movies,
}: MovieCollectionProps) => {
  const moviesToShow = movies.filter((m) =>
    m.name.toLowerCase().includes(filmName.toLowerCase()),
  );

  const isMobile = window.innerWidth < 800;
  const parentWidth = isMobile ? "100%" : "40%";

  if (moviesToShow.length === 0) {
    return null;
  }

  return (
    <div style={{width: parentWidth}} className="mb-4 d-flex flex-column gap-2 align-items-start">
      <span className="fw-bold align-self-start ps-2">{text}</span>

      <div
        style={{ overflowX: "scroll" }}
        className="d-flex flex-row gap-2 p-2 justify-content-start w-100 align-items-start"
      >
        {moviesToShow.map((m) => (
          <MovieButton
            imagePath={m.imagePath}
            filmName={m.name}
            onClick={() => {
              setFilm(m);
            }}
            key={m.id}
          />
        ))}
      </div>
    </div>
  );
};
