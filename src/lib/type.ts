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
  filmType: "сейчас" | "скоро"
}

export interface Director extends MovieCast {}

export interface Actor extends MovieCast {}

export interface MovieCast extends Human {
  revards: Revard[];
  movies: Movie[];
}

export interface Human {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
}

export interface Revard {
  id: number;
  age: number;
  name: string;
  movie: Movie;
  recipient: MovieCast;
}

export interface Hall {
  name: string;
  id: number;
  film: Movie;
  rows: number;
  cols: number;
  appointments: Appointment[];
}


export interface Order{
  id: number;
  
  tickets: Ticket[]
}

export interface Ticket{
  id: number;
  row: number;
  place: number;
  time: string;
  date: string;
  price: number;
  film: string;
  hall: string;
}