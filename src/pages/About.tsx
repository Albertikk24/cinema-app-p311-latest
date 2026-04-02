import { useNavigate } from "react-router-dom";
import { ABOUT_PROJECT, TECHNOLOGIES } from "../App";

export const About = () => {
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate("/");
  };
  return (
    <div className="d-flex flex-column align-items-center p-4 gap-3 text-start position-relative">
      <span className="fs-1">О проекте</span>

      <span>{ABOUT_PROJECT}</span>
      <span className="fs-1">Используемые технологии</span>

      <span>{TECHNOLOGIES}</span>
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
