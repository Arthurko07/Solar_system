export type StatIcon =
  | "ruler"
  | "distance"
  | "period"
  | "spin"
  | "moons"
  | "temp"
  | "mass"
  | "age";

export interface Stat {
  icon: StatIcon;
  label: string;
  value: string;
  sub?: string;
}

export interface Body {
  id: string;
  name: string;
  type: string;
  color: string;
  colorLight: string;
  colorDark: string;
  /** визуальный радиус в мировых единицах (не в масштабе) */
  visualR: number;
  /** радиус орбиты в мировых единицах (сжат для наглядности) */
  orbitR: number;
  initialAngle: number;
  /** истинный сидерический период, земные сутки */
  periodDays: number;
  stats: Stat[];
  fact: string;
  sizePct?: number;
  sizeNote?: string;
  ringed?: boolean;
}

export const SPEEDS = [1, 7, 30, 90, 365];

export const SPEED_LABELS: Record<number, string> = {
  1: "1 день/с",
  7: "7 дней/с",
  30: "30 дней/с",
  90: "90 дней/с",
  365: "1 год/с",
};

export const SUN: Body = {
  id: "sun",
  name: "Солнце",
  type: "Звезда · жёлтый карлик G2V",
  color: "#ffb85c",
  colorLight: "#ffe9bd",
  colorDark: "#f07f2a",
  visualR: 30,
  orbitR: 0,
  initialAngle: 0,
  periodDays: 0,
  stats: [
    {
      icon: "ruler",
      label: "Диаметр",
      value: "1 392 700 км",
      sub: "в 109 раз шире Земли",
    },
    {
      icon: "temp",
      label: "Температура",
      value: "5 500 °C",
      sub: "в ядре ≈ 15 000 000 °C",
    },
    {
      icon: "age",
      label: "Возраст",
      value: "4,6 млрд лет",
      sub: "примерно середина жизни",
    },
    {
      icon: "spin",
      label: "Вращение",
      value: "25–35 суток",
      sub: "на экваторе — быстрее",
    },
    {
      icon: "mass",
      label: "Доля массы",
      value: "99,86 %",
      sub: "всей Солнечной системы",
    },
  ],
  fact: "Свет от Солнца летит до Земли 8 минут 20 секунд — поэтому мы всегда видим звезду такой, какой она была в прошлом.",
};

export const PLANETS: Body[] = [
  {
    id: "mercury",
    name: "Меркурий",
    type: "Планета земной группы",
    color: "#b3a491",
    colorLight: "#ded2c0",
    colorDark: "#655a4c",
    visualR: 4,
    orbitR: 62,
    initialAngle: 0.9,
    periodDays: 87.97,
    stats: [
      { icon: "ruler", label: "Диаметр", value: "4 879 км" },
      {
        icon: "distance",
        label: "Расстояние от Солнца",
        value: "57,9 млн км",
        sub: "0,39 а.е.",
      },
      {
        icon: "period",
        label: "Орбитальный период",
        value: "88 земных суток",
        sub: "самый короткий год",
      },
      {
        icon: "spin",
        label: "Длина суток",
        value: "58,6 земных суток",
        sub: "солнечные сутки — 176 суток",
      },
      { icon: "moons", label: "Спутники", value: "нет" },
      {
        icon: "temp",
        label: "Температура",
        value: "−180…+430 °C",
        sub: "ночь / день",
      },
    ],
    fact: "Солнечные сутки на Меркурии длятся 176 земных суток — вдвое дольше его года: за один «день» здесь успевают пройти два «года».",
    sizePct: 38,
    sizeNote: "×0,38 диаметра Земли",
  },
  {
    id: "venus",
    name: "Венера",
    type: "Планета земной группы",
    color: "#e6bf7d",
    colorLight: "#f8e0b0",
    colorDark: "#96703c",
    visualR: 6.5,
    orbitR: 92,
    initialAngle: 2.4,
    periodDays: 224.7,
    stats: [
      { icon: "ruler", label: "Диаметр", value: "12 104 км" },
      {
        icon: "distance",
        label: "Расстояние от Солнца",
        value: "108,2 млн км",
        sub: "0,72 а.е.",
      },
      {
        icon: "period",
        label: "Орбитальный период",
        value: "224,7 земных суток",
      },
      {
        icon: "spin",
        label: "Длина суток",
        value: "243 земных суток",
        sub: "вращение вспять",
      },
      { icon: "moons", label: "Спутники", value: "нет" },
      {
        icon: "temp",
        label: "Температура",
        value: "+465 °C",
        sub: "самая горячая планета",
      },
    ],
    fact: "Венера вращается вокруг оси в обратную сторону, поэтому Солнце там восходит на западе. А сутки на ней длиннее года.",
    sizePct: 95,
    sizeNote: "×0,95 диаметра Земли",
  },
  {
    id: "earth",
    name: "Земля",
    type: "Планета земной группы",
    color: "#4f9df0",
    colorLight: "#a5d3ff",
    colorDark: "#1d4c92",
    visualR: 7,
    orbitR: 124,
    initialAngle: 4.2,
    periodDays: 365.25,
    stats: [
      { icon: "ruler", label: "Диаметр", value: "12 742 км" },
      {
        icon: "distance",
        label: "Расстояние от Солнца",
        value: "149,6 млн км",
        sub: "1,00 а.е. — эталон",
      },
      {
        icon: "period",
        label: "Орбитальный период",
        value: "365,25 суток",
        sub: "¼ суток даёт високосный год",
      },
      { icon: "spin", label: "Длина суток", value: "23,9 часа" },
      { icon: "moons", label: "Спутники", value: "1", sub: "Луна" },
      {
        icon: "temp",
        label: "Температура",
        value: "+15 °C",
        sub: "средняя по планете",
      },
    ],
    fact: "Земля — единственная известная планета с устойчивыми океанами жидкой воды: они покрывают 71 % её поверхности.",
    sizePct: 100,
    sizeNote: "×1,00 — эталон сравнения",
  },
  {
    id: "mars",
    name: "Марс",
    type: "Планета земной группы",
    color: "#e07a52",
    colorLight: "#f4ab87",
    colorDark: "#8c3f24",
    visualR: 5.2,
    orbitR: 158,
    initialAngle: 1.3,
    periodDays: 686.98,
    stats: [
      { icon: "ruler", label: "Диаметр", value: "6 779 км" },
      {
        icon: "distance",
        label: "Расстояние от Солнца",
        value: "227,9 млн км",
        sub: "1,52 а.е.",
      },
      {
        icon: "period",
        label: "Орбитальный период",
        value: "687 земных суток",
        sub: "≈ 1,88 земного года",
      },
      {
        icon: "spin",
        label: "Длина суток",
        value: "24,6 часа",
        sub: "почти как на Земле",
      },
      { icon: "moons", label: "Спутники", value: "2", sub: "Фобос и Деймос" },
      { icon: "temp", label: "Температура", value: "−63 °C", sub: "средняя" },
    ],
    fact: "На Марсе высится вулкан Олимп — 21,9 км над равниной, самая высокая гора Солнечной системы, втрое выше Эвереста.",
    sizePct: 53,
    sizeNote: "×0,53 диаметра Земли",
  },
  {
    id: "jupiter",
    name: "Юпитер",
    type: "Газовый гигант",
    color: "#d9a066",
    colorLight: "#f2cd9f",
    colorDark: "#875527",
    visualR: 17,
    orbitR: 224,
    initialAngle: 3.4,
    periodDays: 4332.6,
    stats: [
      {
        icon: "ruler",
        label: "Диаметр",
        value: "139 820 км",
        sub: "в 11 раз шире Земли",
      },
      {
        icon: "distance",
        label: "Расстояние от Солнца",
        value: "778,5 млн км",
        sub: "5,20 а.е.",
      },
      {
        icon: "period",
        label: "Орбитальный период",
        value: "11,9 земных лет",
        sub: "4 333 суток",
      },
      {
        icon: "spin",
        label: "Длина суток",
        value: "9,9 часа",
        sub: "самое быстрое вращение",
      },
      { icon: "moons", label: "Спутники", value: "95", sub: "крупнейший — Ганимед" },
      {
        icon: "temp",
        label: "Температура",
        value: "−110 °C",
        sub: "верхний слой облаков",
      },
    ],
    fact: "Большое красное пятно — ураган размером с Землю, который бушует в атмосфере Юпитера уже более 350 лет.",
    sizePct: 100,
    sizeNote: "×11,0 диаметра Земли",
  },
  {
    id: "saturn",
    name: "Сатурн",
    type: "Газовый гигант",
    color: "#e3c98f",
    colorLight: "#f7e7bd",
    colorDark: "#8f6f38",
    visualR: 14.5,
    orbitR: 282,
    initialAngle: 5.5,
    periodDays: 10759.2,
    ringed: true,
    stats: [
      { icon: "ruler", label: "Диаметр", value: "116 460 км" },
      {
        icon: "distance",
        label: "Расстояние от Солнца",
        value: "1 434 млн км",
        sub: "9,58 а.е.",
      },
      {
        icon: "period",
        label: "Орбитальный период",
        value: "29,4 земных лет",
        sub: "10 759 суток",
      },
      { icon: "spin", label: "Длина суток", value: "10,7 часа" },
      { icon: "moons", label: "Спутники", value: "146", sub: "рекорд системы · Титан" },
      { icon: "temp", label: "Температура", value: "−140 °C", sub: "верх облаков" },
    ],
    fact: "Средняя плотность Сатурна — 0,69 г/см³, меньше плотности воды: в достаточно большом океане гигант не утонул бы.",
    sizePct: 100,
    sizeNote: "×9,1 диаметра Земли",
  },
  {
    id: "uranus",
    name: "Уран",
    type: "Ледяной гигант",
    color: "#9ad6d9",
    colorLight: "#cdeef0",
    colorDark: "#477e86",
    visualR: 10,
    orbitR: 336,
    initialAngle: 2.9,
    periodDays: 30688.5,
    stats: [
      { icon: "ruler", label: "Диаметр", value: "50 724 км" },
      {
        icon: "distance",
        label: "Расстояние от Солнца",
        value: "2 871 млн км",
        sub: "19,2 а.е.",
      },
      {
        icon: "period",
        label: "Орбитальный период",
        value: "84 земных года",
        sub: "30 687 суток",
      },
      {
        icon: "spin",
        label: "Длина суток",
        value: "17,2 часа",
        sub: "вращение «лёжа на боку»",
      },
      { icon: "moons", label: "Спутники", value: "28", sub: "Титания, Оберон…" },
      { icon: "temp", label: "Температура", value: "−195 °C", sub: "верх облаков" },
    ],
    fact: "Ось Урана наклонена на 98°: планета катится по орбите «лёжа на боку», и каждый полюс по 42 года смотрит то на Солнце, то в темноту.",
    sizePct: 100,
    sizeNote: "×3,98 диаметра Земли",
  },
  {
    id: "neptune",
    name: "Нептун",
    type: "Ледяной гигант",
    color: "#4f6ee0",
    colorLight: "#93aaf6",
    colorDark: "#22356e",
    visualR: 9.6,
    orbitR: 388,
    initialAngle: 4.9,
    periodDays: 60182,
    stats: [
      { icon: "ruler", label: "Диаметр", value: "49 244 км" },
      {
        icon: "distance",
        label: "Расстояние от Солнца",
        value: "4 495 млн км",
        sub: "30,1 а.е.",
      },
      {
        icon: "period",
        label: "Орбитальный период",
        value: "164,8 земных лет",
        sub: "60 190 суток",
      },
      { icon: "spin", label: "Длина суток", value: "16,1 часа" },
      { icon: "moons", label: "Спутники", value: "16", sub: "крупнейший — Тритон" },
      { icon: "temp", label: "Температура", value: "−200 °C", sub: "верх облаков" },
    ],
    fact: "На Нептуне дуют самые быстрые ветры в Солнечной системе — до 2 100 км/ч, вдвое быстрее скорости звука на Земле.",
    sizePct: 100,
    sizeNote: "×3,86 диаметра Земли",
  },
];
