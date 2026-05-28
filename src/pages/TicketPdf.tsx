import { useNavigate } from "react-router-dom";
import { useFilmStore } from "../FilmStore";
import type { Ticket } from "../lib/type";
import { usePDF } from "react-to-pdf";
import { PaymentBackground } from "../components/background";
import "./ticket-pdf.css";

export const TicketPdf = () => {
  const navigate = useNavigate();
  const { reset, currentOrder, selectedFilm } = useFilmStore();
  const { targetRef, toPDF } = usePDF({ filename: "Tickets.pdf" });

  // Проверка на null
  if (!currentOrder || !selectedFilm) {
    navigate("/");
    return null;
  }

  const handleHomeClick = () => {
    navigate("/");
    reset();
  };

  const handleDownloadTickets = () => {
    toPDF();
  };

  return (
    <div className="d-flex flex-column gap-3 align-items-center ticket-pdf-container">
      <PaymentBackground />
      <button
        style={{ position: "absolute", right: "10px", top: "10px" }}
        onClick={handleHomeClick}
        className="back-btn"
        aria-label="Закрыть"
      >
        🗙
      </button>
      <button
        style={{ position: "absolute", left: "10px", top: "10px" }}
        onClick={handleDownloadTickets}
        className="back-btn"
        aria-label="Скачать билеты"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="30"
          height="30"
          fill="currentColor"
          className="bi bi-download"
          viewBox="0 0 16 16"
        >
          <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5" />
          <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708z" />
        </svg>
      </button>

      <span className="display-4 text-center">Билеты</span>

      <div style={{ overflowY: "scroll" }} className="d-flex flex-row align-items-center justify-content-start flex-wrap gap-3 w-100 p-1">
        {currentOrder.tickets.map((t, i) => (
          <Ticket
            key={i}
            ticket={t}
            imagePath={selectedFilm.imagePath}
          />
        ))}
      </div>

      {/* Скрытый контейнер для PDF */}
      <div ref={targetRef} className="a4-container">
        {currentOrder.tickets.map((t, i) => (
          <Ticket
            key={`pdf-${i}`}
            ticket={t}
            imagePath={selectedFilm.imagePath}
          />
        ))}
      </div>
    </div>
  );
};

interface TicketProps {
  ticket: Ticket;
  imagePath: string;
}

const Ticket = ({ ticket, imagePath }: TicketProps) => {
  return (
    <div
      style={{
        height: "130px",
        overflow: "hidden",
        color: "white",
        fontSize: "14px",
        maxWidth: "350px",
        border: "solid",
        borderWidth: "1px",
        borderColor: "rgb(0, 0, 0)",
      }}
      className="w-100 shadow rounded-3 d-flex flex-row justify-content-between align-items-center glowing-box"
    >
      <img style={{ width: "100px" }} src={imagePath} alt={ticket.film} />
      <div className="h-100 w-100 d-flex flex-column lh-1 p-2 justify-content-between">
        <span className="text-center text-nowrap text-warning">{ticket.film}</span>
        <span>Дата: {ticket.date}</span>
        <span>Время: {ticket.time}</span>
        <span>Ряд {ticket.row}</span>
        <span>Место {ticket.place}</span>
        <span className="text-end fs-3 text-warning">{ticket.price} ₽</span>
      </div>
      <div
        style={{ backgroundColor: "white", width: "40px" }}
        className="d-flex flex-row align-items-center p-1 h-100"
      >
        <img style={{ height: "100%" }} src="/code.jpg" alt="QR-код" />
      </div>
    </div>
  );
};