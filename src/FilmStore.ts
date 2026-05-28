import { create } from "zustand";
import { persist } from "zustand/middleware";
import { HALLS } from "./lib/data";
import type { Hall, Movie, Order } from "./lib/type";

export interface Appointment {
  id: number;
  date: string;
  times: FilmTime[];
}

export interface FilmTime {
  id: number;
  film: Movie;
  time: string;
}

export interface Place {
  id?: number;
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
  selectedFilm: Movie | null;
  selectedHall: Hall | null;
  selectedAppointment: Appointment | null;
  selectedFilmTime: FilmTime | null;
  
  setFilm: (f: Movie | null) => void;
  setHall: (h: Hall | null) => void;
  setAppointment: (a: Appointment | null) => void;
  setFilmTime: (ft: FilmTime | null) => void;
  setCurrentOrder: (o: Order | null) => void;
  addReservedSeats: (seats: Place[]) => void;
  reset: () => void;
  resetAll: () => void;
  setBgFilm: (s: boolean) => void;
  setBgAnimated: (s: boolean) => void;
}

export const useFilmStore = create<FilmStoreState>()(
  persist(
    (set) => ({
      isBgAnimated: false,
      isBgFilmOn: false,
      halls: HALLS,
      reservedSeats: [],
      currentOrder: null,
      selectedFilm: null,
      selectedHall: null,
      selectedAppointment: null,
      selectedFilmTime: null,

      setFilm: (f) => set({ selectedFilm: f }),
      setHall: (h) => set({ selectedHall: h }),
      setAppointment: (a) => set({ selectedAppointment: a }),
      setFilmTime: (ft) => set({ selectedFilmTime: ft }),
      setCurrentOrder: (o) => set({ currentOrder: o }),
      
      addReservedSeats: (seats) =>
        set((state) => ({
          reservedSeats: [...state.reservedSeats, ...seats],
        })),
      
      reset: () =>
        set({
          selectedFilm: null,
          selectedHall: null,
          selectedAppointment: null,
          selectedFilmTime: null,
          currentOrder: null,
        }),
      
      resetAll: () =>
        set({
          selectedFilm: null,
          selectedHall: null,
          selectedAppointment: null,
          selectedFilmTime: null,
          currentOrder: null,
          reservedSeats: [],
        }),
      
      setBgAnimated: (s) => set({ isBgAnimated: s }),
      setBgFilm: (s) => set({ isBgFilmOn: s }),
    }),
    {
      name: "cinema-storage",
      partialize: (state) => ({ reservedSeats: state.reservedSeats }),
    }
  )
);