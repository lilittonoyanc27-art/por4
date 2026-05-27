import { VocabItem, SentenceItem } from "./types";

export const AVATARS = [
  { emoji: "🦊", name: "Zorro" },
  { emoji: "🐼", name: "Panda" },
  { emoji: "🦖", name: "Dino" },
  { emoji: "🦄", name: "Unicornio" },
  { emoji: "🚀", name: "Cohete" },
  { emoji: "🔥", name: "Fuego" },
  { emoji: "❄️", name: "Hielo" },
  { emoji: "🐱", name: "Gato" },
  { emoji: "🦁", name: "León" },
  { emoji: "🐵", name: "Mono" },
];

export const VOCAB_TOPICS: { [key: string]: { label: string; icon: string; items: VocabItem[] } } = {
  animales: {
    label: "Animales",
    icon: "🦁",
    items: [
      { id: "a1", emoji: "🐶", word: "perro", translation: "շուն" },
      { id: "a2", emoji: "🐱", word: "gato", translation: "կատու" },
      { id: "a3", emoji: "🐴", word: "caballo", translation: "ձի" },
      { id: "a4", emoji: "🐮", word: "vaca", translation: "կով" },
      { id: "a5", emoji: "🐦", word: "pájaro", translation: "թռչուն" },
      { id: "a6", emoji: "🐟", word: "pez", translation: "ձուկ" },
      { id: "a7", emoji: "🐻", word: "oso", translation: "արջ" },
      { id: "a8", emoji: "🦁", word: "león", translation: "առյուծ" },
      { id: "a9", emoji: "🐰", word: "conejo", translation: "ճագար" },
      { id: "a10", emoji: "🐘", word: "elefante", translation: "փիղ" }
    ]
  },
  colores: {
    label: "Colores",
    icon: "🎨",
    items: [
      { id: "c1", emoji: "🔴", word: "rojo", translation: "կարմիր" },
      { id: "c2", emoji: "🔵", word: "azul", translation: "կապույտ" },
      { id: "c3", emoji: "🟡", word: "amarillo", translation: "դեղին" },
      { id: "c4", emoji: "🟢", word: "verde", translation: "կանաչ" },
      { id: "c5", emoji: "⚪", word: "blanco", translation: "սպիտակ" },
      { id: "c6", emoji: "⚫", word: "negro", translation: "սև" },
      { id: "c7", emoji: "🟠", word: "naranja", translation: "նարնջագույն" },
      { id: "c8", emoji: "🌸", word: "rosa", translation: "վարդագույն" },
      { id: "c9", emoji: "🟣", word: "violeta", translation: "մանուշակագույն" },
      { id: "c10", emoji: "🟤", word: "marrón", translation: "շագանակագույն" }
    ]
  },
  comida: {
    label: "Comida",
    icon: "🍎",
    items: [
      { id: "f1", emoji: "🍎", word: "manzana", translation: "խնձոր" },
      { id: "f2", emoji: "🍌", word: "plátano", translation: "բանան" },
      { id: "f3", emoji: "🍞", word: "pan", translation: "հաց" },
      { id: "f4", emoji: "🥛", word: "leche", translation: "կաթ" },
      { id: "f5", emoji: "🧀", word: "queso", translation: "պանիր" },
      { id: "f6", emoji: "💧", word: "agua", translation: "ջուր" },
      { id: "f7", emoji: "🍅", word: "tomate", translation: "լոլիկ" },
      { id: "f8", emoji: "🍫", word: "chocolate", translation: "շոկոլադ" },
      { id: "f9", emoji: "🥚", word: "huevo", translation: "ձու" },
      { id: "f10", emoji: "🍕", word: "pizza", translation: "պիցցա" }
    ]
  },
  escuela: {
    label: "Escuela",
    icon: "🎒",
    items: [
      { id: "s1", emoji: "🧑‍🎓", word: "estudiante", translation: "աշակերտ" },
      { id: "s2", emoji: "👩‍🏫", word: "profesor", translation: "ուսուցիչ" },
      { id: "s3", emoji: "📖", word: "libro", translation: "գիրք" },
      { id: "s4", emoji: "✏️", word: "lápiz", translation: "մատիտ" },
      { id: "s5", emoji: "🎒", word: "mochila", translation: "պայուսակ" },
      { id: "s6", emoji: "🏫", word: "escuela", translation: "դպրոց" },
      { id: "s7", emoji: "📓", word: "cuaderno", translation: "տետր" },
      { id: "s8", emoji: "🪑", word: "silla", translation: "աթոռ" },
      { id: "s9", emoji: "🪵", word: "mesa", translation: "սեղան" },
      { id: "s10", emoji: "🖥️", word: "ordenador", translation: "համակարգիչ" }
    ]
  },
  casa_familia: {
    label: "Casa & Familia",
    icon: "🏠",
    items: [
      { id: "h1", emoji: "🏠", word: "casa", translation: "տուն" },
      { id: "h2", emoji: "👨‍👩‍👧‍👦", word: "familia", translation: "ընտանիք" },
      { id: "h3", emoji: "👨", word: "padre", translation: "հայր" },
      { id: "h4", emoji: "👩", word: "madre", translation: "մայր" },
      { id: "h5", emoji: "👦", word: "hermano", translation: "եղբայր" },
      { id: "h6", emoji: "👧", word: "hermana", translation: "քույր" },
      { id: "h7", emoji: "☀️", word: "sol", translation: "արև" },
      { id: "h8", emoji: "🌙", word: "luna", translation: "լուսին" },
      { id: "h9", emoji: "🌳", word: "árbol", translation: "ծառ" },
      { id: "h10", emoji: "🌹", word: "flor", translation: "ծաղիկ" }
    ]
  }
};

export const SENTENCES: SentenceItem[] = [
  {
    id: "s_1",
    spanish: "El gato negro duerme en la cama.",
    translation: "Սև կատուն քնում է մահճակալին:"
  },
  {
    id: "s_2",
    spanish: "Me gusta comer una manzana roja.",
    translation: "Ինձ դուր է գալիս ուտել կարմիր խնձոր:"
  },
  {
    id: "s_3",
    spanish: "Mi hermano tiene una mochila grande.",
    translation: "Իմ եղբայրն ունի մեծ պայուսակ:"
  },
  {
    id: "s_4",
    spanish: "La escuela es bonita y grande.",
    translation: "Դպրոցը գեղեցիկ է և մեծ:"
  },
  {
    id: "s_5",
    spanish: "El pájaro vuela en el cielo azul.",
    translation: "Թռչունը թռչում է կապույտ երկնքում:"
  },
  {
    id: "s_6",
    spanish: "Nosotros vivimos en una casa verde.",
    translation: "Մենք ապրում ենք կանաչ տանը:"
  },
  {
    id: "s_7",
    spanish: "El sol brilla mucho esta mañana.",
    translation: "Արևը շատ է փայլում այս առավոտ:"
  },
  {
    id: "s_8",
    spanish: "El perro corre rápido en el parque.",
    translation: "Շունը արագ վազում է զբոսայգում:"
  },
  {
    id: "s_9",
    spanish: "Yo leo un libro muy interesante.",
    translation: "Ես շատ հետաքրքիր գիրք եմ կարդում:"
  },
  {
    id: "s_10",
    spanish: "Mi madre hace chocolate caliente delicioso.",
    translation: "Մայրիկս պատրաստում է համեղ տաք շոկոլադ:"
  },
  {
    id: "s_11",
    spanish: "El agua fría es buena para la salud.",
    translation: "Սառը ջուրը լավ է առողջության համար:"
  },
  {
    id: "s_12",
    spanish: "Tengo un amigo alegre en la escuela.",
    translation: "Ես ուրախ ընկեր ունեմ դպրոցում:"
  }
];
