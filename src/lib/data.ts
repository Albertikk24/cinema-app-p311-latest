import type { Appointment, FilmTime } from "../FilmStore";
import type { Actor, Director, Hall, Movie } from "./type";

const q_tarantino = {
  id: 1,
  firstName: "Квентин",
  lastName: "Тарантино",
  age: 17,
  movies: [],
  revards: [],
} as Director;

const s_jackson = {
  id: 2,
  firstName: "Самуэль",
  lastName: "Джексон",
  age: 16,
  movies: [],
  revards: [],
} as Actor;

export const MOVIES = [
  {
    id: 1,
    name: "Омерзительная восьмерка",
    imagePath: "/movies/eght.jpg",
    description:
      "США после Гражданской войны. Легендарный охотник за головами Джон Рут по кличке Вешатель конвоирует заключенную. ",
    rating: 9,
    pricePerTicket: 150,
    director: q_tarantino,
    cast: [s_jackson],
    filmType: "сейчас"
  },
  {
    id: 2,
    name: "Матрица",
    imagePath: "/movies/matrix.jpg",
    description: "Матрица ",
    rating: 8,
    pricePerTicket: 200,
    director: q_tarantino,
    cast: [s_jackson],
    filmType: "сейчас"
  },
  {
    id: 3,
    name: "Призрак в доспехах",
    imagePath: "/movies/ghost.jpg",
    description: "ghost ",
    rating: 10,
    pricePerTicket: 180,
    director: q_tarantino,
    cast: [s_jackson],
    filmType: "сейчас"
  },
  {
    id: 4,
    name: "Бумер",
    imagePath: "/movies/boomer.jpg",
    description: "Классный фильм",
    rating: 9,
    pricePerTicket: 150,
    director: q_tarantino,
    cast: [s_jackson],
    filmType: "сейчас"
  },
  {
    id: 5,
    name: "Аватар",
    imagePath: "/movies/avatar.jpg",
    description: "Попса",
    rating: 8,
    pricePerTicket: 250,
    director: q_tarantino,
    cast: [s_jackson],
    filmType: "скоро"
  },
  {
    id: 6,
    name: "Люди в черном",
    imagePath: "/movies/MIB.jpg",
    description: "Фэнтэзи с Уиллом Смитом в главной роле",
    rating: 10,
    pricePerTicket: 220,
    director: q_tarantino,
    cast: [s_jackson],
    filmType: "сейчас"
  },
] as Movie[];

// const res_pl_10_07 = [] as Place[];

// const res_pl_12_07 = [] as Place[];

// const res_pl_16_08 = [] as Place[];

// const res_pl_18_08 = [] as Place[];

const ft_10_07 = {
  id: 1,
  time: "10:00",
  film: MOVIES[0]
} as FilmTime;

const ft_12_07 = {
  id: 2,
  time: "12:00",
  film: MOVIES[1]
} as FilmTime;

const ft_16_08 = {
  id: 3,
  time: "16:00",
  film: MOVIES[2]
} as FilmTime;

const ft_18_08 = {
  id: 4,
  time: "18:00",
  film: MOVIES[5]
} as FilmTime;

const app_1 = {
  id: 1,
  data: "7 Марта",
  times: [ft_10_07, ft_12_07]
} as Appointment;

const app_2 = {
  id: 2,
  data: "8 Марта",
  times: [ft_16_08, ft_18_08]
} as Appointment;

const app_3 = {
  id: 3,
  data: "7 Марта",
  times: [ft_10_07, ft_12_07]
} as Appointment;

const app_4 = {
  id: 4,
  data: "8 Марта",
  times: [ft_16_08, ft_18_08]
} as Appointment;

export const HALLS = [
  {
    id: 1,
    name: "Большой зал",
    rows: 5,
    cols: 6,
    appointments: [app_1, app_2],
  },

  {
    id: 2,
    name: "Маленький зал",
    rows: 3,
    cols: 5,
    appointments: [app_3, app_4],
  },


] as Hall[];



