import { HALLS } from "./lib/data";
import type { Hall, Movie, Order } from "./lib/type";
import { create } from "zustand";

export interface Appointment {
  id: number;
  data: string;
  times: FilmTime[];
}

export interface FilmTime {
  id: number;
  film: Movie;
  time: string;
}

export interface Place {
  id: number;
  hallId: number;
  filmTimeId: number;
  appointmentId: number;
  filmId: number;
  row: number;
  seat: number;
}

interface FilmStoreState {
  isBgAnimated: boolean;
  isBgFilmOn: boolean;
  halls: Hall[];
  reservedSeats: Place[];

  currentOrder: Order | null;

  selectedAppointment: Appointment | null;
  selectedFilmTime: FilmTime | null;

  selectedFilm: Movie | null;
  selectedHall: Hall | null;

  setFilm: (f: Movie | null) => void;
  setHall: (h: Hall | null) => void;
  setAppointment: (a: Appointment | null) => void;
  setFilmTime: (ft: FilmTime | null) => void;
  setCurrentOrder: (o: Order | null) => void;
  setReservedSeats: (seats: Place[]) => void;
  reset: () => void;

  setBgFilm: (s: boolean) => void;
  setBgAnimated: (s: boolean) => void;
}

export const useFilmStore = create<FilmStoreState>((set) => ({
  isBgAnimated: false,
  isBgFilmOn: false,
  halls: HALLS,
  reservedSeats: [] as Place[],
  currentOrder: null,
  selectedFilm: null,
  selectedHall: null,
  selectedAppointment: null,
  selectedFilmTime: null,

  setFilm: (f) => set(() => ({ selectedFilm: f })),
  setHall: (h) => set(() => ({ selectedHall: h })),
  setAppointment: (a) => set(() => ({ selectedAppointment: a })),
  setFilmTime: (ft) => set(() => ({ selectedFilmTime: ft })),
  setCurrentOrder: (o) => set(() => ({ currentOrder: o })),
  setReservedSeats: (seats) =>
    set((state) => ({ reservedSeats: state.reservedSeats.concat(seats) })),

  reset: () =>
    set(() => ({
      selectedFilm: null,
      selectedHall: null,
      selectedAppointment: null,
      selectedFilmTime: null,
      currentOrder: null,
    })),
  setBgAnimated: (s) =>
    set(() => ({
      isBgAnimated: s
    })),
  setBgFilm: (s) =>
    set(() => ({
      isBgFilmOn: s
    })),
}));
