import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { DateTime } from "./pages/DateTime";
import { MoviesList } from "./pages/MoviesList";
import { Movie } from "./pages/Movie";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Seats } from "./pages/Seats";
import { Halls } from "./pages/Halls";
import { Home } from "./pages/Home";
import { Contacts } from "./pages/Contacts";
import { About } from "./pages/About";
import { Payment } from "./pages/Payment";
import { TicketPdf } from "./pages/TicketPdf";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/about" element={<About />} />
        <Route path="/movieslist" element={<MoviesList />} />
        <Route path="/movie" element={<Movie />} />
        <Route path="/halls" element={<Halls />} />
        <Route path="/datetime" element={<DateTime />} />
        <Route path="/seats" element={<Seats />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/pdf" element={<TicketPdf />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;

export const CINEMA_NAME = "Max Cinema";

export const DESCRIPTION_TEXTS = [
  "Cервис онлайн-бронирования билетов в кино. Проект создан как пример современного веб-сервиса для покупки билетов.",
  "Приложение позволяет выбрать фильм, посмотреть доступные сеансы, выбрать места на схеме зала и оформить бронирование.",
  "Нажмите «Начать», чтобы протестировать приложение.",
];

export const ABOUT_PROJECT =
  "Приложение представляет из себя онлайн сервис по бронированию и покупке билетов в кино. " +
  "В приложении есть коллекция фильмов, доступных для просмотра. Несколько залов на выбор пользователя. " +
  "Есть возможность выбрать дату и время сеанса для выбранного фильма. " +
  "Выбрать сиденья в зале. Оплатить выбранные билеты и получить их в формате PDF. " +
  "Сервис отслеживает уже купленные ранее билеты и не дает возможность выбрать уже забронированные места.";
export const TECHNOLOGIES =
  "React 19, TypeScripr, HTML/CSS, Bootstrap," +
  "react-dom-router, react-to-pdf, zustand, vite. Приложение является" +
  "только fornt end, развернуто на railway.com";
