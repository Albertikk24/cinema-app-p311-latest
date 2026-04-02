import { useNavigate } from "react-router-dom";
import { useFilmStore } from "../FilmStore";
import "./datetime.css";
import { Background } from "./background";

export const DateTime = () => {
  const navigate = useNavigate();

  const {
    selectedFilm,
    setHall,
    reset,
    setAppointment,
    selectedAppointment,
    selectedHall,
    selectedFilmTime,
    setFilmTime,
  } = useFilmStore();

  const handleBackClick = () => {
    navigate("/halls");
    setHall(null);
    setAppointment(null);
    setFilmTime(null);
  };

  const handleCloseClick = () => {
    navigate("/");
    reset();
  };

  const handleSeatsSelect = () => {
    // const app = {
    //   data: selectedDate,
    //   time: selectedTime,
    // } as Appointment;

    // setAppoitment(app);
    navigate("/seats");
  };

  return (
    <div className="d-flex flex-column gap-3 align-items-center date-time-container">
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

      <span className="text-start w-100 px-1">Выберите дату</span>

      <div
        style={{ overflowX: "scroll" }}
        className="d-flex flex-row gap-3 w-100 px-3"
      >
        {selectedHall?.appointments
          .filter((a) => a.times.some((t) => t.film.id === selectedFilm?.id))
          .map((a) => (
            <DateButton
              key={a.id}
              isSelected={selectedAppointment?.id === a.id}
              date={a.data}
              onButtonClick={() => {
                if (selectedAppointment?.id === a.id) {
                  setAppointment(null);
                } else {
                  setAppointment(a);
                  setFilmTime(null);
                }
              }}
            />
          ))}
      </div>
      {selectedAppointment && (
        <span className="text-start w-100 px-1">Выберите время</span>
      )}

      {selectedAppointment && (
        <div
          style={{ overflowX: "scroll" }}
          className="d-flex flex-row gap-3 w-100 px-3"
        >
          {selectedAppointment.times
            .filter((t) => t.film.id === selectedFilm?.id)
            .map((ft) => (
              <TimeButton
                key={ft.id}
                isSelected={ft.id === selectedFilmTime?.id}
                time={ft.time}
                onButtonClick={() => {
                  if (ft.id === selectedFilmTime?.id) {
                    setFilmTime(null);
                  } else {
                    setFilmTime(ft);
                  }
                }}
              />
            ))}
        </div>
      )}

      <button
        onClick={handleSeatsSelect}
        disabled={!selectedFilmTime}
        className="btn btn-primary align-self-center mt-5"
      >
        Выбрать места
      </button>
    </div>
  );
};

interface TimeButtonProp {
  isSelected: boolean;
  time: string;
  onButtonClick: () => void;
}

const TimeButton = ({ isSelected, time, onButtonClick }: TimeButtonProp) => {
  return (
    <div
      onClick={onButtonClick}
      className={
        isSelected
          ? "bg-primary px-2 rounded-2 text-light"
          : "bg-dark px-2 rounded-2"
      }
    >
      {time}
    </div>
  );
};

interface DateButtonProp {
  isSelected: boolean;
  date: string;
  onButtonClick: () => void;
}

const DateButton = ({ isSelected, date, onButtonClick }: DateButtonProp) => {
  return (
    <div
      onClick={onButtonClick}
      className={
        isSelected
          ? "bg-primary text-light px-2 rounded-2"
          : "bg-dark px-2 rounded-2"
      }
    >
      <span className="text-nowrap">{date}</span>
    </div>
  );
};
