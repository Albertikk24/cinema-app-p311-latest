import { useNavigate } from "react-router-dom";
import { ABOUT_PROJECT, TECHNOLOGIES } from "../App";

export const About = () => {
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate("/");
  };

  const isMobile = window.innerWidth < 800;

  const nameSize = isMobile ? "44px" : "70px";

  const textWidth = isMobile ? "100%" : "50%";
  const textSize = isMobile ? "14px" : "18px";

  return (
    <div className="d-flex flex-column align-items-center p-4 gap-5 text-start position-relative">
      <span className="lh-1 text-center" style={{ fontSize: nameSize }}>
        О проекте
      </span>

      <span style={{ width: textWidth, fontSize: textSize }}>
        {ABOUT_PROJECT}
      </span>
      <span className="lh-1 text-center" style={{ width: textWidth, fontSize: nameSize }}>
        Используемые технологии
      </span>

      <span style={{ width: textWidth, fontSize: textSize }} >{TECHNOLOGIES}</span>
      <button
        style={{ left: "10px", top: "20px" }}
        onClick={handleBackClick}
        className="back-btn"
      >
        ←
      </button>
    </div>
  );
};
