import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useFilmStore, type Place } from "../FilmStore";
import type { Order, Ticket } from "../lib/type";
import "./seats.css";
import { Background } from "./background";


export const Seats = () => {
  const navigate = useNavigate();

  const {
    reset,
    selectedHall,
    selectedFilmTime,
    selectedAppointment,
    selectedFilm,
    reservedSeats,
    setReservedSeats,
    setCurrentOrder,
  } = useFilmStore();

  const [selectedSeats, setSeats] = useState<Place[]>([]);

  const onSeatClick = (r: number, c: number) => {
    if (selectedSeats.find((s) => s.row === r && s.seat === c)) {
      setSeats((state) => {
        return state.filter((s) => !(s.row === r && s.seat === c));
      });
    } else {
      setSeats((state) => {
        const seat = {
          hallId: selectedHall?.id,
          filmTimeId: selectedFilmTime?.id,
          appointmentId: selectedAppointment?.id,
          filmId: selectedFilm?.id,
          row: r,
          seat: c,
        } as Place;
        return state.concat(seat);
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
    setReservedSeats(selectedSeats);
    let tickets = [] as Ticket[];
    for (let i = 0; i < selectedSeats.length; i++) {
      let place = selectedSeats[i];
      const ticket = {
        id: i + 1,
        row: place.row,
        place: place.seat,
        time: selectedFilmTime?.time,
        date: selectedAppointment?.data,
        price: selectedFilm?.pricePerTicket,
        film: selectedFilm?.name,
        hall: String(selectedHall?.id),
      } as Ticket;
      tickets = tickets.concat(ticket);
    }
    const order = { id: 1, tickets: tickets } as Order;

    setCurrentOrder(order);

    navigate("/payment");
  };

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
        <img width={"100%"} src={selectedFilm?.imagePath} />
      </div>
      <span className="display-3 text-center w-100 px-3">
        {selectedFilm?.name}
      </span>
      <div className="d-flex flex-row gap-2 text-info fs-3">
        <span>{selectedAppointment?.data}</span>
        <span>{selectedFilmTime?.time}</span>
      </div>

      <div className="d-flex flex-column gap-1 align-self-center">
        {Array.from({ length: selectedHall?.rows ?? 1 }, (_, ir) => (
          <div key={ir} className="d-flex flex-row gap-1">
            {Array.from({ length: selectedHall?.cols ?? 1 }, (_, ic) => (
              <Seat
                key={ic + ir}
                onClick={() => {
                  onSeatClick(ir, ic);
                }}
                isSelected={
                  selectedSeats.find((s) => s.row === ir && s.seat === ic) !==
                  undefined
                }
                isBusy={reservedSeats.some(
                  (s) =>
                    s.hallId === selectedHall?.id &&
                    s.appointmentId === selectedAppointment?.id &&
                    s.filmTimeId === selectedFilmTime?.id &&
                    s.filmId === selectedFilm?.id &&
                    s.row === ir &&
                    s.seat === ic,
                )}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="d-flex flex-row gap-1 w-100 justify-content-between align-items-center px-5 mt-3">
        <span className="display-5 text-info">
          {selectedSeats.length * (selectedFilm?.pricePerTicket ?? 0)} ₽
        </span>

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
    if (isBusy) {
      return;
    }

    onClick();
  };

  let style = "";

  if (isBusy) {
    style = "busy";
  } else if (isSelected) {
    style = "selected";
  }

  return (
    <div onClick={handleSeatClick} className="seat-container">
      <div className={"base " + style}></div>
      <div className={"top " + style}></div>
    </div>
  );
};
