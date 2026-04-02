import { MOVIES } from "../lib/data";
import "./carusel.css";

export const Carusel = () => {
  const doubleMovies = [...MOVIES, ...MOVIES];
  const seconds = 20;
  const seconds2 = 16;
  const secondGap = 30;

  return (
    <div
      style={{ overflowY: "hidden", height: "100dvh", top: 0, zIndex: -10, }}
      className="d-flex flex-row blur-home position-relative position-absolute w-100"
    >
      <div
        style={{ animationDuration: seconds + "s", left: "0px" }}
        className="d-flex flex-column gap-2 w-50 align-items-stretch pe-1 movie-animated"
      >
        {doubleMovies.map((m, i) => (
          <img key={m.id + "-" + i} src={m.imagePath} />
        ))}
      </div>
      <div
        style={{ animationDuration: seconds2 + "s", right: "0px" }}
        className="d-flex flex-column gap-2 w-50 align-items-stretch ps-1 movie-animated"
      >
        <div style={{marginBottom: secondGap + "px"}}></div>
        {doubleMovies.map((m, i) => (
          <img key={m.id + "-" + i} src={m.imagePath} />
        ))}
      </div>
    </div>
  );
};
