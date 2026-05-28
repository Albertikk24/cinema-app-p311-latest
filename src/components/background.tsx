import { useLocation } from "react-router-dom";
import { useFilmStore } from "../FilmStore";
import "./background.css";

export const Background = () => {
  const location = useLocation();
  const { selectedFilm, isBgFilmOn, isBgAnimated } = useFilmStore();

  return (
    <>
      {isBgFilmOn && location.pathname !== "/movieslist" && selectedFilm ? (
        <>
          <img 
            src={selectedFilm.imagePath} 
            className="bg-image" 
            alt="background"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
          <div
            style={{ zIndex: "-4", backgroundColor: "rgba(0, 0, 0, 0.6)" }}
            className="h-100 w-100 position-absolute"
          ></div>
        </>
      ) : (
        <>
          <div className="bg-color"></div>
          <div
            className={`ball ball-top light-blue ${isBgAnimated ? "ball-animated" : ""}`}
          ></div>
          <div
            className={`ball ball-bottom dark-purple ${isBgAnimated ? "ball-animated" : ""}`}
          ></div>
        </>
      )}
    </>
  );
};

export const PaymentBackground = () => {
  const { isBgAnimated } = useFilmStore();

  return (
    <>
      <div className="bg-payment-color"></div>
      <div
        className={`ball ball-top light-green ${isBgAnimated ? "ball-animated" : ""}`}
      ></div>
      <div
        className={`ball ball-bottom salat-green ${isBgAnimated ? "ball-animated" : ""}`}
      ></div>
    </>
  );
};