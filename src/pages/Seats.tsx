import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useFilmStore, type Place } from "../FilmStore";
import type { Order, Ticket } from "../lib/type";
import "./seats.css";
import { Background } from "../components/background";

export const Seats = () => {
  const navigate = useNavigate();

  const {
    reset,
    selectedHall,
    selectedFilmTime,
    selectedAppointment,
    selectedFilm,
    reservedSeats,
    addReservedSeats,
    setCurrentOrder,
  } = useFilmStore();

  const [selectedSeats, setSeats] = useState<Place[]>([]);

  // Проверка на null
  if (!selectedFilm || !selectedHall || !selectedFilmTime || !selectedAppointment) {
    navigate("/movieslist");
    return null;
  }

  const onSeatClick = (r: number, c: number) => {
    if (selectedSeats.find((s) => s.row === r && s.seat === c)) {
      setSeats((state) => state.filter((s) => !(s.row === r && s.seat === c)));
    } else {
      setSeats((state) => {
        const seat: Place = {
          hallId: selectedHall.id,
          filmTimeId: selectedFilmTime.id,
          appointmentId: selectedAppointment.id,
          filmId: selectedFilm.id,
          row: r,
          seat: c,
        };
        return [...state, seat];
      });
    }
  };

  const handleBackClick = () => {
    navigate("/datetime");
  };

  const handleCloseClick = () => {
    navigate("/");
    reset();
  };

  const handlePayClick = () => {
    addReservedSeats(selectedSeats);

    const tickets: Ticket[] = selectedSeats.map((place, index) => ({
      id: Date.now() + index,
      row: place.row,
      place: place.seat,
      time: selectedFilmTime.time,
      date: selectedAppointment.date,
      price: selectedFilm.pricePerTicket,
      film: selectedFilm.name,
      hall: selectedHall.name,
    }));

    const order: Order = { id: Date.now(), tickets };
    setCurrentOrder(order);
    navigate("/payment");
  };

  const totalPrice = selectedSeats.length * selectedFilm.pricePerTicket;

  return (
    <div className="d-flex flex-column gap-2 align-items-center seats-container">
      <Background />
      <button
        style={{ left: "10px", top: "10px" }}
        onClick={handleBackClick}
        className="back-btn"
      >
        ←
      </button>
      <button
        style={{ right: "10px", top: "10px" }}
        onClick={handleCloseClick}
        className="back-btn"
      >
        🗙
      </button>
      <div
        style={{ height: "320px", width: "225px" }}
        className="mt-5 rounded-4 overflow-hidden shadow"
      >
        <img width="100%" src={selectedFilm.imagePath} alt={selectedFilm.name} />
      </div>
      <span className="display-3 text-center w-100 px-3">{selectedFilm.name}</span>
      <div className="d-flex flex-row gap-2 text-info fs-3">
        <span>{selectedAppointment.date}</span>
        <span>{selectedFilmTime.time}</span>
      </div>

      <div className="d-flex flex-column gap-1 align-self-center">
        {Array.from({ length: selectedHall.rows }, (_, ir) => (
          <div key={ir} className="d-flex flex-row gap-1">
            {Array.from({ length: selectedHall.cols }, (_, ic) => (
              <Seat
                key={`${ir}-${ic}`}
                onClick={() => onSeatClick(ir, ic)}
                isSelected={selectedSeats.some((s) => s.row === ir && s.seat === ic)}
                isBusy={reservedSeats.some(
                  (s) =>
                    s.hallId === selectedHall.id &&
                    s.appointmentId === selectedAppointment.id &&
                    s.filmTimeId === selectedFilmTime.id &&
                    s.filmId === selectedFilm.id &&
                    s.row === ir &&
                    s.seat === ic
                )}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="d-flex flex-row gap-1 w-100 justify-content-between align-items-center px-5 mt-3">
        <span className="display-5 text-info">{totalPrice} ₽</span>
        <button
          style={{ textTransform: "uppercase" }}
          disabled={selectedSeats.length === 0}
          onClick={handlePayClick}
          className="btn btn-primary rounded-pill px-4"
        >
          Оплатить
        </button>
      </div>
    </div>
  );
};

interface SeatProps {
  isBusy: boolean;
  isSelected: boolean;
  onClick: () => void;
}

const Seat = ({ isBusy, isSelected, onClick }: SeatProps) => {
  const handleSeatClick = () => {
    if (isBusy) return;
    onClick();
  };

  let style = "";
  if (isBusy) style = "busy";
  else if (isSelected) style = "selected";

  return (
    <div onClick={handleSeatClick} className="seat-container" role="button" aria-label="Место">
      <div className={"base " + style}></div>
      <div className={"top " + style}></div>
    </div>
  );
};