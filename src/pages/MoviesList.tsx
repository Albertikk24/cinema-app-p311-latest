import { useNavigate } from "react-router-dom";
import { MOVIES } from "../lib/data";
import { useFilmStore } from "../FilmStore";
import { useState } from "react";
import "./movie-list.css";
import type { Movie } from "../lib/type";
import { Background } from "../components/background";
import { useIsMobile } from "../hooks/useMediaQuery";

export const MoviesList = () => {
  const [filmName, setFilmName] = useState<string>("");
  const [isSettingsOpen, setSettingsOpen] = useState<boolean>(false);
  const { setFilm, setBgAnimated, setBgFilm, isBgFilmOn, isBgAnimated } = useFilmStore();
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  const handleBackClick = () => {
    navigate("/");
  };

  const handleSettingsClick = () => {
    setSettingsOpen(!isSettingsOpen);
  };

  const handleSearchFilmChange = (fn: string) => {
    setFilmName(fn);
  };

  const searchWidth = isMobile ? "85%" : "25%";

  return (
    <div className="d-flex flex-column gap-1 align-items-center movies-list-container">
      <Background />
      <button
        style={{ position: "absolute", left: "10px", top: "20px", zIndex: 10 }}
        onClick={handleBackClick}
        className="back-btn"
      >
        ←
      </button>

      <button
        style={{ position: "absolute", right: "10px", top: "20px", zIndex: 10 }}
        onClick={handleSettingsClick}
        className={`back-btn ${isSettingsOpen ? "bg-primary" : ""}`}
        aria-label="Настройки"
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

      <span className="fw-bold fs-4 my-4" style={{ marginTop: "80px" }}>
        Выберите фильм
      </span>

      <input
        style={{ width: searchWidth, backgroundColor: "rgba(54,54,54,0.2)" }}
        className="form-control mb-4"
        type="text"
        placeholder="Введите название фильма"
        onChange={(e) => handleSearchFilmChange(e.target.value)}
        value={filmName}
      />

      {/* Сейчас в прокате — с горизонтальным скроллом */}
      <MovieCollectionWithScroll
        text="Сейчас в прокате"
        setFilm={setFilm}
        filmName={filmName}
        movies={MOVIES.filter((m) => m.filmType === "сейчас")}
      />

      {/* Скоро выйдут — без скролла (сетка) */}
      <MovieCollectionGrid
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
          role="dialog"
          aria-label="Настройки"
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
                aria-label="Закрыть"
              />
            </div>
            <div className="form-check form-switch">
              <input
                checked={isBgFilmOn}
                className="form-check-input"
                type="checkbox"
                id="bgFilmSwitch"
                onChange={(e) => setBgFilm(e.target.checked)}
              />
              <label className="form-check-label" htmlFor="bgFilmSwitch">
                Изображение фильма на фон
              </label>
            </div>
            <div className="form-check form-switch">
              <input
                checked={isBgAnimated}
                className="form-check-input"
                type="checkbox"
                id="bgAnimatedSwitch"
                onChange={(e) => setBgAnimated(e.target.checked)}
              />
              <label className="form-check-label" htmlFor="bgAnimatedSwitch">
                Анимация фона
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ========== КНОПКА ФИЛЬМА ==========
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
      style={{ width: "120px", flexShrink: 0 }}
      className="d-flex flex-column lh-1 align-items-center gap-2 text-center"
    >
      <div
        onClick={handleMovieClick}
        style={{
          width: "120px",
          height: "160px",
          overflow: "hidden",
          cursor: "pointer",
          borderRadius: "12px",
          backgroundColor: "#1a1a2e",
        }}
        className="position-relative"
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && handleMovieClick()}
      >
        <img
          width="100%"
          height="100%"
          className="position-absolute top-0 start-0"
          src={imagePath}
          alt={filmName}
          style={{ objectFit: "cover" }}
        />
      </div>
      <span style={{ fontSize: "12px", textAlign: "center" }}>{filmName}</span>
    </div>
  );
};

// ========== С ГОРИЗОНТАЛЬНЫМ СКРОЛЛОМ (СЕЙЧАС В ПРОКАТЕ) ==========
interface MovieCollectionScrollProps {
  text: string;
  filmName: string;
  movies: Movie[];
  setFilm: (f: Movie | null) => void;
}

const MovieCollectionWithScroll = ({ text, filmName, setFilm, movies }: MovieCollectionScrollProps) => {
  const moviesToShow = movies.filter((m) =>
    m.name.toLowerCase().includes(filmName.toLowerCase())
  );
  const isMobile = useIsMobile();
  const containerWidth = isMobile ? "100%" : "70%";

  if (moviesToShow.length === 0) return null;

  return (
    <div style={{ width: containerWidth, marginBottom: "30px" }}>
      <span className="fw-bold fs-5 mb-3 d-block ps-2">{text}</span>

      {/* КРАСИВЫЙ ГОРИЗОНТАЛЬНЫЙ СКРОЛЛ */}
      <div
        className="custom-horizontal-scroll"
        style={{
          overflowX: "auto",
          overflowY: "hidden",
          WebkitOverflowScrolling: "touch",
          paddingBottom: "15px",
          display: "flex",
          flexDirection: "row",
          gap: "16px",
          paddingLeft: "8px",
          paddingRight: "8px",
        }}
      >
        {moviesToShow.map((m) => (
          <MovieButton
            key={m.id}
            imagePath={m.imagePath}
            filmName={m.name}
            onClick={() => setFilm(m)}
          />
        ))}
      </div>
    </div>
  );
};

// ========== БЕЗ СКРОЛЛА (СЕТКА) ДЛЯ "СКОРО ВЫЙДУТ" ==========
interface MovieCollectionGridProps {
  text: string;
  filmName: string;
  movies: Movie[];
  setFilm: (f: Movie | null) => void;
}

const MovieCollectionGrid = ({ text, filmName, setFilm, movies }: MovieCollectionGridProps) => {
  const moviesToShow = movies.filter((m) =>
    m.name.toLowerCase().includes(filmName.toLowerCase())
  );
  const isMobile = useIsMobile();
  const containerWidth = isMobile ? "95%" : "70%";

  if (moviesToShow.length === 0) return null;

  return (
    <div style={{ width: containerWidth, marginBottom: "30px" }}>
      <span className="fw-bold fs-5 mb-3 d-block ps-2">{text}</span>

      {/* СЕТКА — без скролла, перенос на следующую строку */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "start",
          gap: "16px",
          padding: "8px",
        }}
      >
        {moviesToShow.map((m) => (
          <div key={m.id} style={{ flexShrink: 0 }}>
            <MovieButton
              imagePath={m.imagePath}
              filmName={m.name}
              onClick={() => setFilm(m)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};