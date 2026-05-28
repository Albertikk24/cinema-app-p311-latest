import type { Appointment, FilmTime } from "../FilmStore";
import type { Actor, Award, Director, Hall, Movie } from "./type";

// ========== РЕЖИССЁРЫ ==========
const q_tarantino: Director = {
  id: 1,
  firstName: "Квентин",
  lastName: "Тарантино",
  age: 61,
  movies: [],
  awards: [],
};

const l_wachowski: Director = {
  id: 2,
  firstName: "Лана",
  lastName: "Вачовски",
  age: 58,
  movies: [],
  awards: [],
};

const c_nolan: Director = {
  id: 3,
  firstName: "Кристофер",
  lastName: "Нолан",
  age: 53,
  movies: [],
  awards: [],
};

const j_cameron: Director = {
  id: 4,
  firstName: "Джеймс",
  lastName: "Кэмерон",
  age: 69,
  movies: [],
  awards: [],
};

const d_villeneuve: Director = {
  id: 5,
  firstName: "Дени",
  lastName: "Вильнёв",
  age: 56,
  movies: [],
  awards: [],
};

const p_Jackson: Director = {
  id: 6,
  firstName: "Питер",
  lastName: "Джексон",
  age: 62,
  movies: [],
  awards: [],
};

const r_scott: Director = {
  id: 7,
  firstName: "Ридли",
  lastName: "Скотт",
  age: 86,
  movies: [],
  awards: [],
};

// ========== АКТЁРЫ (только те, кто реально снимался) ==========
const s_jackson: Actor = {
  id: 1,
  firstName: "Сэмюэл",
  lastName: "Джексон",
  age: 75,
  movies: [],
  awards: [],
  biography: "Американский актёр и продюсер. Снялся в более чем 150 фильмах, включая 'Криминальное чтиво', 'Мстители', 'Джанго освобождённый'.",
  photoUrl: "/images/samuel-jackson.jpg",
};

const k_reeves: Actor = {
  id: 2,
  firstName: "Киану",
  lastName: "Ривз",
  age: 59,
  movies: [],
  awards: [],
  biography: "Канадский актёр, режиссёр и филантроп. Известен по ролям в фильмах 'Матрица', 'Джон Уик'.",
  photoUrl: "/images/keanu-reeves.jpg",
};

const l_dicaprio: Actor = {
  id: 3,
  firstName: "Леонардо",
  lastName: "ДиКаприо",
  age: 49,
  movies: [],
  awards: [],
  biography: "Американский актёр и продюсер. Лауреат премии 'Оскар' за фильм 'Выживший'.",
  photoUrl: "/images/leonardo-dicaprio.jpg",
};

const j_gordon_levitt: Actor = {
  id: 4,
  firstName: "Джозеф",
  lastName: "Гордон-Левитт",
  age: 43,
  movies: [],
  awards: [],
  biography: "Американский актёр, режиссёр и предприниматель. Известен по фильмам '500 дней лета', 'Начало'.",
  photoUrl: "/images/joseph-gordon-levitt.jpg",
};

const t_hardy: Actor = {
  id: 5,
  firstName: "Том",
  lastName: "Харди",
  age: 46,
  movies: [],
  awards: [],
  biography: "Британский актёр и продюсер. Известен по фильмам 'Безумный Макс', 'Начало', 'Легенда'.",
  photoUrl: "/images/tom-hardy.jpg",
};

const m_freeman: Actor = {
  id: 6,
  firstName: "Морган",
  lastName: "Фриман",
  age: 86,
  movies: [],
  awards: [],
  biography: "Американский актёр и рассказчик. Лауреат премии 'Оскар' за фильм 'Малышка на миллион'.",
  photoUrl: "/images/morgan-freeman.jpg",
};

const c_bale: Actor = {
  id: 7,
  firstName: "Кристиан",
  lastName: "Бэйл",
  age: 50,
  movies: [],
  awards: [],
  biography: "Британский актёр. Лауреат премии 'Оскар' за фильм 'Боец'. Известен по роли Бэтмена.",
  photoUrl: "/images/christian-bale.jpg",
};

const h_leading: Actor = {
  id: 8,
  firstName: "Хоакин",
  lastName: "Феникс",
  age: 49,
  movies: [],
  awards: [],
  biography: "Американский актёр. Лауреат премии 'Оскар' за роль Джокера.",
  photoUrl: "/images/joaquin-phoenix.jpg",
};

const e_blunt: Actor = {
  id: 9,
  firstName: "Эмили",
  lastName: "Блант",
  age: 41,
  movies: [],
  awards: [],
  biography: "Британская актриса. Номинантка на премию 'Золотой глобус'. Известна по фильмам 'Дьявол носит Prada', 'Грань будущего'.",
  photoUrl: "/images/emily-blunt.jpg",
};

const b_pitt: Actor = {
  id: 10,
  firstName: "Брэд",
  lastName: "Питт",
  age: 60,
  movies: [],
  awards: [],
  biography: "Американский актёр и продюсер. Лауреат премии 'Оскар'.",
  photoUrl: "/images/brad-pitt.jpg",
};

// ========== ФИЛЬМЫ (реальный актёрский состав) ==========
export const MOVIES: Movie[] = [
  {
    id: 1,
    name: "Омерзительная восьмёрка",
    imagePath: "/images/hateful-eight.jpg",
    description: "США после Гражданской войны. Легендарный охотник за головами Джон Рут по кличке Вешатель конвоирует заключённую. Восемь незнакомцев вынуждены ждать метель в придорожной лавке. Но кто из них тот, кто заслуживает петли?",
    rating: 8.5,
    pricePerTicket: 350,
    director: q_tarantino,
    cast: [s_jackson], // Реально: Сэмюэл Джексон, Курт Рассел (нет фото)
    filmType: "сейчас",
  },
  {
    id: 2,
    name: "Матрица",
    imagePath: "/images/matrix.jpg",
    description: "Программист Томас Андерсон узнаёт страшную тайну: реальность — это иллюзия, созданная машинами. Нео предстоит освободить человечество из рабства.",
    rating: 9.0,
    pricePerTicket: 400,
    director: l_wachowski,
    cast: [k_reeves], // Реально: Киану Ривз, Лоренс Фишберн (нет фото)
    filmType: "сейчас",
  },
  {
    id: 3,
    name: "Призрак в доспехах",
    imagePath: "/images/ghost-in-the-shell.jpg",
    description: "Киберпанк-антиутопия. Майор Мотоко Кусанаги охотится за таинственным хакером Кукловодом.",
    rating: 8.2,
    pricePerTicket: 350,
    director: q_tarantino,
    cast: [], // Реально: Скарлетт Йоханссон (нет фото)
    filmType: "сейчас",
  },
  {
    id: 4,
    name: "Интерстеллар",
    imagePath: "/images/interstellar.jpg",
    description: "Земля на грани экологической катастрофы. Группа исследователей отправляется через червоточину в поисках новой планеты.",
    rating: 9.2,
    pricePerTicket: 450,
    director: c_nolan,
    cast: [l_dicaprio, j_gordon_levitt], // Реально: Мэттью МакКонахи (нет фото), но ДиКаприо нет
    filmType: "сейчас",
  },
  {
    id: 5,
    name: "Тёмный рыцарь",
    imagePath: "/images/dark-knight.jpg",
    description: "Бэтмен сталкивается с Джокером — безумным преступником, который сеет хаос в Готэме.",
    rating: 9.1,
    pricePerTicket: 420,
    director: c_nolan,
    cast: [c_bale, m_freeman], // Бэйл + Фриман (реально: Бэйл, Хит Леджер, Фриман)
    filmType: "сейчас",
  },
  {
    id: 6,
    name: "Дюна",
    imagePath: "/images/dune.jpg",
    description: "Молодой Пол Атрейдес оказывается в центре борьбы за пустынную планету Арракис.",
    rating: 8.8,
    pricePerTicket: 480,
    director: d_villeneuve,
    cast: [], // Реально: Тимоти Шаламе (нет фото)
    filmType: "сейчас",
  },
  {
    id: 7,
    name: "Властелин колец: Братство кольца",
    imagePath: "/images/fellowship-of-the-ring.jpg",
    description: "Скромный хоббит Фродо получает в наследство Кольцо Всевластья и отправляется в опасное путешествие.",
    rating: 9.0,
    pricePerTicket: 500,
    director: p_Jackson,
    cast: [], // Реально: Элайджа Вуд, Иэн Маккеллен (нет фото)
    filmType: "сейчас",
  },
  {
    id: 8,
    name: "Гладиатор",
    imagePath: "/images/gladiator.jpg",
    description: "Римский полководец Максимус предан императором, теряет семью и становится гладиатором.",
    rating: 8.9,
    pricePerTicket: 400,
    director: r_scott,
    cast: [h_leading], // Хоакин Феникс (реально: Рассел Кроу нет фото)
    filmType: "сейчас",
  },
  {
    id: 9,
    name: "Начало",
    imagePath: "/images/inception.jpg",
    description: "Кобб — вор, крадущий секреты через сны. Ему дают задание: внедрить идею в сознание наследника.",
    rating: 9.1,
    pricePerTicket: 450,
    director: c_nolan,
    cast: [l_dicaprio, j_gordon_levitt, t_hardy],
    filmType: "сейчас",
  },
  {
    id: 10,
    name: "Легенда",
    imagePath: "/images/legend.jpg",
    description: "Реальная история близнецов Реджи и Ронни Крэй, правивших Лондоном 60-х.",
    rating: 8.3,
    pricePerTicket: 350,
    director: r_scott,
    cast: [t_hardy, e_blunt],
    filmType: "сейчас",
  },
  {
    id: 11,
    name: "Ford против Ferrari",
    imagePath: "/images/ford-v-ferrari.jpg",
    description: "Гонка за гоночным превосходством между Ford и Ferrari.",
    rating: 8.6,
    pricePerTicket: 380,
    director: c_nolan,
    cast: [c_bale], // Реально: Кристиан Бэйл + Мэтт Дэймон (нет фото)
    filmType: "сейчас",
  },
  {
    id: 12,
    name: "Джокер",
    imagePath: "/images/joker.jpg",
    description: "Психологическая драма о происхождении короля хаоса. Артур Флек теряет контроль над реальностью.",
    rating: 9.0,
    pricePerTicket: 420,
    director: d_villeneuve,
    cast: [h_leading],
    filmType: "скоро",
  },
  {
    id: 13,
    name: "Оппенгеймер",
    imagePath: "/images/oppenheimer.jpg",
    description: "История создателя атомной бомбы. Гений и разрушитель в одном лице.",
    rating: 9.3,
    pricePerTicket: 480,
    director: c_nolan,
    cast: [e_blunt], // Эмили Блант (реально: Киллиан Мёрфи нет фото)
    filmType: "скоро",
  },
  {
    id: 14,
    name: "Аватар: Путь воды",
    imagePath: "/images/avatar-way-of-water.jpg",
    description: "Джейк и Нейтири создают семью. Но война возвращается.",
    rating: 8.5,
    pricePerTicket: 550,
    director: j_cameron,
    cast: [], // Реально: Сэм Уортингтон, Зои Салдана (нет фото)
    filmType: "скоро",
  },
  {
    id: 15,
    name: "Дюна 2",
    imagePath: "/images/dune-part-two.jpg",
    description: "Пол Атрейдес объединяется с фременами, чтобы отомстить убийцам отца.",
    rating: 9.2,
    pricePerTicket: 520,
    director: d_villeneuve,
    cast: [], // Реально: Тимоти Шаламе (нет фото)
    filmType: "скоро",
  },
  {
    id: 16,
    name: "Люди в чёрном",
    imagePath: "/images/men-in-black.jpg",
    description: "Агенты К и Джей следят за пришельцами на Земле. Когда инопланетный террорист угрожает планете.",
    rating: 7.9,
    pricePerTicket: 250,
    director: q_tarantino,
    cast: [s_jackson], // Реально: Сэмюэл Джексон + Томми Ли Джонс (нет фото)
    filmType: "сейчас",
  },
];

// ========== СЕАНСЫ ==========
const createFilmTimes = (film: Movie, time: string, id: number): FilmTime => ({
  id,
  time,
  film,
});

const juneDates = [
  "1 июня", "2 июня", "3 июня", "4 июня", "5 июня", "6 июня", "7 июня", "8 июня", "9 июня", "10 июня",
  "11 июня", "12 июня", "13 июня", "14 июня", "15 июня", "16 июня", "17 июня", "18 июня", "19 июня", "20 июня",
  "21 июня", "22 июня", "23 июня", "24 июня", "25 июня", "26 июня", "27 июня", "28 июня", "29 июня", "30 июня"
];

const showTimes = ["10:00", "13:00", "16:00", "19:00", "22:00"];

let timeId = 1;

const bigHallMovies = MOVIES.filter(m => m.filmType === "сейчас").slice(0, 8);
const smallHallMovies = MOVIES.slice(8, 16);

const bigHallAppointments: Appointment[] = [];
const smallHallAppointments: Appointment[] = [];

bigHallMovies.forEach((movie, idx) => {
  const date = juneDates[idx % juneDates.length];
  const times = showTimes.map((time) => createFilmTimes(movie, time, timeId++));
  bigHallAppointments.push({ id: bigHallAppointments.length + 1, date, times });
});

smallHallMovies.forEach((movie, idx) => {
  const date = juneDates[(idx + 5) % juneDates.length];
  const times = showTimes.map((time) => createFilmTimes(movie, time, timeId++));
  smallHallAppointments.push({ id: smallHallAppointments.length + 1, date, times });
});

export const HALLS: Hall[] = [
  {
    id: 1,
    name: "Большой зал",
    rows: 6,
    cols: 8,
    appointments: bigHallAppointments,
  },
  {
    id: 2,
    name: "Маленький зал",
    rows: 4,
    cols: 6,
    appointments: smallHallAppointments,
  },
];