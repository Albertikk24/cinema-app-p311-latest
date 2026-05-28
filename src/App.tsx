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