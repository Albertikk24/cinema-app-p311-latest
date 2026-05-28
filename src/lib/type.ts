import type { Appointment } from "../FilmStore";

export interface Movie {
  id: number;
  imagePath: string;
  name: string;
  description: string;
  rating: number;
  pricePerTicket: number;
  director: Director;
  cast: Actor[];
  filmType: "сейчас" | "скоро";
}

export interface Director extends MovieCast {}

export interface Actor extends MovieCast {
  biography?: string;
  photoUrl?: string;
}

export interface MovieCast extends Human {
  awards: Award[];
  movies: Movie[];
}

export interface Human {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
}

export interface Award {
  id: number;
  year: number;
  name: string;
  movie: Movie;
  recipient: MovieCast;
}

export interface Hall {
  id: number;
  name: string;
  rows: number;
  cols: number;
  appointments: Appointment[];
}

export interface Order {
  id: number;
  tickets: Ticket[];
}

export interface Ticket {
  id: number;
  row: number;
  place: number;
  time: string;
  date: string;
  price: number;
  film: string;
  hall: string;
}