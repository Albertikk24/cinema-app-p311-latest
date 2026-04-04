import { MOVIES } from "../lib/data";
import "./carusel.css";

export const Carusel = () => {
  const doubleMovies = [...MOVIES, ...MOVIES];
  const seconds1 = 50;
  const seconds2 = 40;
  const seconds3 = 60;

  const isMobile = window.innerWidth < 800;

  const caruselWidth = isMobile ? "100%" : "30%";
  const columnWidth = isMobile ? "50%" : "33%";

  return (
    <div
      style={{
        overflowY: "hidden",
        height: "100dvh",
        top: 0,
        zIndex: -10,
        width: caruselWidth,
      }}
      className="d-flex flex-row blur-home position-relative position-absolute justify-content-center"
    >
      <div
        style={{
          animationDuration: seconds1 + "s",
          width: columnWidth,
        }}
        className="d-flex flex-column gap-2 align-items-stretch pe-1 movie-animated"
      >
        {doubleMovies.map((m, i) => (
          <img key={m.id + "-" + i} src={m.imagePath} />
        ))}
      </div>
      <div
        style={{
          animationDuration: seconds2 + "s",
          width: columnWidth,
        }}
        className="d-flex flex-column gap-2 align-items-stretch ps-1 movie-animated"
      >
        {doubleMovies.map((m, i) => (
          <img key={m.id + "-" + i} src={m.imagePath} />
        ))}
      </div>
      {!isMobile && (
        <div
          style={{
            animationDuration: seconds3 + "s",
            width: columnWidth,
          }}
          className="d-flex flex-column gap-2 align-items-stretch ps-1 movie-animated"
        >
          {doubleMovies.map((m, i) => (
            <img key={m.id + "-" + i} src={m.imagePath} />
          ))}
        </div>
      )}
    </div>
  );
};
