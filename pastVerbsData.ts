export interface PastQuestion {
  id: string;
  tense: "perfecto" | "indefinido" | "imperfecto";
  question: string; // e.g. "Ayer yo ____ (ir) al cine."
  translation: string; // Armenian translation
  translationRu: string; // Russian translation
  options: string[];
  correctAnswer: string;
  verb: string;
  explanation: string; // Russian explanation
  explanationArm: string; // Armenian explanation
  isException: boolean;
}

export const PAST_QUESTIONS: PastQuestion[] = [
  // --- PRETÉRITO INDEFINIDO EXCEPTIONS ---
  {
    id: "pi_1",
    tense: "indefinido",
    question: "Ayer Liliana ____ (ir) a la playa con sus amigos.",
    translation: "Երեկ Լիլիանան ընկերների հետ գնաց լողափ:",
    translationRu: "Вчера Лилиана пошла на пляж со своими друзьями.",
    options: ["fue", "iba", "ha ido", "fui"],
    correctAnswer: "fue",
    verb: "ir (Irregular)",
    explanation: "Глагол 'ir' (идти/ехать) в Pretérito Indefinido полностью меняет основу. Форма для él/ella/usted — 'fue'.",
    explanationArm: "«Ir» (գնալ) բայը Pretérito Indefinido-ում ամբողջությամբ փոխում է հիմքը: É/ella/usted-ի համար ձևն է՝ «fue»: ",
    isException: true
  },
  {
    id: "pi_2",
    tense: "indefinido",
    question: "La semana pasada yo ____ (hacer) un pastel delicioso.",
    translation: "Անցյալ շաբաթ ես համեղ տորթ պատրաստեցի:",
    translationRu: "На прошлой неделе я приготовил(а) вкусный пирог.",
    options: ["hice", "hizo", "hacía", "he hecho"],
    correctAnswer: "hice",
    verb: "hacer (Irregular)",
    explanation: "Глагол 'hacer' (делать) в Indefinido имеет особую основу 'hic-'. Форма для Yo — 'hice'. (Обратите внимание: для él/ella пишется 'hizo' с буквой 'z').",
    explanationArm: "«Hacer» (անել/պատրաստել) բայը Indefinido-ում ունի հատուկ «hic-» հիմքը: Yo-ի ձևն է՝ «hice»: (él/ella-ի համար գրվում է «hizo»՝ «z» տառով):",
    isException: true
  },
  {
    id: "pi_3",
    tense: "indefinido",
    question: "Nosotros ____ (tener) que estudiar mucho para el examen de ayer.",
    translation: "Մենք ստիպված էինք շատ սովորել երեկվա քննության համար:",
    translationRu: "Мы должны были много учиться для вчерашнего экзамена.",
    options: ["tuvimos", "teníamos", "hemos tenido", "tuvieron"],
    correctAnswer: "tuvimos",
    verb: "tener (Irregular)",
    explanation: "Глагол 'tener' получает нерегулярную основу 'tuv-' в Indefinido. Для Nosotros правильная форма — 'tuvimos'.",
    explanationArm: "«Tener» բայը Indefinido-ում ստանում է անկանոն «tuv-» հիմքը: Nosotros-ի համար ճիշտ ձևն է՝ «tuvimos»:",
    isException: true
  },
  {
    id: "pi_4",
    tense: "indefinido",
    question: "¿Qué le ____ (decir) tú a tu hermano la tarde de ayer?",
    translation: "Ի՞նչ ասացիր դու եղբորդ երեկ երեկոյան:",
    translationRu: "Что ты сказал(а) своему брату вчера вечером?",
    options: ["dijiste", "decías", "has dicho", "dijo"],
    correctAnswer: "dijiste",
    verb: "decir (Irregular)",
    explanation: "Глагол 'decir' (сказать) имеет нерегулярную j-основу 'dij-' в Indefinido. Для Tú форма звучит как 'dijiste'.",
    explanationArm: "«Decir» (ասել) բայն Indefinido-ում ունի անկանոն j-հիմք՝ «dij-»: Tú-ի համար ձևն է՝ «dijiste»:",
    isException: true
  },
  {
    id: "pi_5",
    tense: "indefinido",
    question: "Los estudiantes ____ (estar) muy felices de aprender español.",
    translation: "Աշակերտները շատ ուրախ էին (եղան) իսպաներեն սովորելու համար:",
    translationRu: "Студенты были очень рады изучать испанский.",
    options: ["estuvieron", "estaban", "estuvimos", "han estado"],
    correctAnswer: "estuvieron",
    verb: "estar (Irregular)",
    explanation: "Глагол 'estar' (быть/находиться) имеет нерегулярную основу 'estuv-' и не имеет графического ударения. Для Ellos/Ellas — 'estuvieron'.",
    explanationArm: "«Estar» (լինել/գտնվել) բայն ունի անկանոն «estuv-» հիմքը և չունի գրավոր շեշտ: Ellos/Ellas-ի համար ձևն է՝ «estuvieron»:",
    isException: true
  },

  // --- PRETÉRITO PERFECTO EXCEPTIONS ---
  {
    id: "pp_1",
    tense: "perfecto",
    question: "Hoy mi mamá ha ____ (escribir) una carta muy bonita.",
    translation: "Այսօր մայրիկս մի շատ գեղեցիկ նամակ է գրել:",
    translationRu: "Сегодня моя мама написала очень красивое письмо.",
    options: ["escribido", "escrito", "escribió", "escribía"],
    correctAnswer: "escrito",
    verb: "escribir (Irregular)",
    explanation: "Причастие глагола 'escribir' является нерегулярным: 'escrito' (НЕ escribido).",
    explanationArm: "«Escribir» բայի դերբայը (participio) անկանոն է՝ «escrito» (ոչ թե escribido):",
    isException: true
  },
  {
    id: "pp_2",
    tense: "perfecto",
    question: "¿Has ____ (ver) la nueva película animada con el panda?",
    translation: "Տեսե՞լ ես նոր անիմացիոն ֆիլմը պանդայի մասին:",
    translationRu: "Ты видел(а) новый мультфильм с пандой?",
    options: ["visto", "vido", "viste", "veías"],
    correctAnswer: "visto",
    verb: "ver (Irregular)",
    explanation: "Глагол 'ver' (видеть) образует неправильное причастие 'visto' в Pretérito Perfecto.",
    explanationArm: "«Ver» (տեսնել) բայը Pretérito Perfecto-ում կազմում է անկանոն դերբայ՝ «visto»:",
    isException: true
  },
  {
    id: "pp_3",
    tense: "perfecto",
    question: "Nosotros ya hemos ____ (abrir) todos los regalos del torneo.",
    translation: "Մենք արդեն բացել ենք մրցաշարի բոլոր նվերները:",
    translationRu: "Мы уже открыли все подарки турнира.",
    options: ["abierto", "abrido", "abrimos", "abrían"],
    correctAnswer: "abierto",
    verb: "abrir (Irregular)",
    explanation: "Причастие 'abierto' (от глагола abrir) является исключением из правил образования правильных форм на -ido.",
    explanationArm: "«Abierto» դերբայը (abrir - բացել բայից) բացառություն է -ido-ով կանոնավոր ձևերի կազմության կանոնից:",
    isException: true
  },
  {
    id: "pp_4",
    tense: "perfecto",
    question: "El niño travieso ha ____ (romper) el juguete de madera.",
    translation: "Չարաճճի երեխան կոտրել է փայտե խաղալիքը:",
    translationRu: "Непослушный ребёнок сломал деревянную игрушку.",
    options: ["roto", "rompido", "rompió", "rompía"],
    correctAnswer: "roto",
    verb: "romper (Irregular)",
    explanation: "Причастие от 'romper' (ломать/разбивать) всегда нерегулярно: 'roto'.",
    explanationArm: "«Romper» (կոտրել) բայի դերբայը միշտ անկանոն է՝ «roto»:",
    isException: true
  },
  {
    id: "pp_5",
    tense: "perfecto",
    question: "¿Quién de ustedes ha ____ (hacer) los deberes de español?",
    translation: "Ձեզնից ո՞վ է պատրաստել (արել) իսպաներենի տնային աշխատանքները:",
    translationRu: "Кто из вас сделал домашнее задание по испанскому?",
    options: ["hacho", "hacido", "hecho", "hizo"],
    correctAnswer: "hecho",
    verb: "hacer (Irregular)",
    explanation: "У глагола 'hacer' (делать) причастие полностью исключительное: 'hecho'. Помогает строить составное прошедшее время.",
    explanationArm: "«Hacer» բայի դերբայը բացարձակապես անկանոն է՝ «hecho»:",
    isException: true
  },

  // --- PRETÉRITO IMPERFECTO EXCEPTIONS ---
  {
    id: "pim_1",
    tense: "imperfecto",
    question: "Cuando yo ____ (ser) niño, jugaba mucho en el jardín.",
    translation: "Երբ ես երեխա էի, շատ էի խաղում պարտեզում:",
    translationRu: "Когда я был ребёнком, я много играл в саду.",
    options: ["era", "fui", "sería", "he sido"],
    correctAnswer: "era",
    verb: "ser (Irregular)",
    explanation: "В Pretérito Imperfecto есть всего ТРИ глагола-исключения: 'ser', 'ir' и 'ver'. Для 'ser' (быть) форма Yo — 'era'.",
    explanationArm: "Pretérito Imperfecto-ում կա ընդամենը ԵՐԵՔ անկանոն բայ՝ «ser», «ir» և «ver»: «Ser» (լինել-ի) համար Yo-ի ձևն է՝ «era»:",
    isException: true
  },
  {
    id: "pim_2",
    tense: "imperfecto",
    question: "Cada verano, nosotros ____ (ir) a las montañas mágicas.",
    translation: "Ամեն ամառ մենք գնում էինք կախարդական լեռներ:",
    translationRu: "Каждое лето мы ездили в волшебные горы.",
    options: ["íbamos", "fuimos", "íbais", "hemos ido"],
    correctAnswer: "íbamos",
    verb: "ir (Irregular)",
    explanation: "Исключение глагола 'ir' в Imperfecto: основа 'ib-'. Форма Nosotros пишется с обязательным графическим ударением: 'íbamos'.",
    explanationArm: "«Ir» բայի բացառությունը Imperfecto-ում. ունի «ib-» հիմքը: Nosotros-ի ձևը գրվում է պարտադիր շեշտով` «íbamos»:",
    isException: true
  },
  {
    id: "pim_3",
    tense: "imperfecto",
    question: "Mi abuela siempre ____ (ver) los pájaros cantar al amanecer.",
    translation: "Տատիկս միշտ տեսնում էր (նայում էր), թե ինչպես են թռչունները երգում լուսաբացին:",
    translationRu: "Моя бабушка всегда видела (наблюдала), как поют птицы на рассвете.",
    options: ["veía", "vio", "vía", "ha visto"],
    correctAnswer: "veía",
    verb: "ver (Irregular)",
    explanation: "Третье исключение Imperfecto — глагол 'ver' (видеть). Он сохраняет гласную 'e' перед окончаниями: 'veía', 'veías', 'veía'...",
    explanationArm: "Imperfecto-ի երրորդ բացառությունը «ver» (տեսնել) բայն է: Այն պահպանում է «e» ձայնավորը վերջավորություններից առաջ՝ «veía», «veías», «veía»...",
    isException: true
  },

  // --- REGULAR PAST CONJUGATIONS (PRACTICE) ---
  {
    id: "reg_1",
    tense: "perfecto",
    question: "Nosotros hemos ____ (cantar) una hermosa canción.",
    translation: "Մենք մի գեղեցիկ երգ ենք երգել:",
    translationRu: "Мы спели одну красивую песню.",
    options: ["cantado", "cantó", "cantamos", "cantaba"],
    correctAnswer: "cantado",
    verb: "cantar (Regular)",
    explanation: "Правильные глаголы на -AR в Pretérito Perfecto принимают окончание причастия -ado.",
    explanationArm: "-AR-ով վերջացող կանոնավոր բայերը Pretérito Perfecto-ում ստանում են -ado դերբայական վերջավորությունը:",
    isException: false
  },
  {
    id: "reg_2",
    tense: "perfecto",
    question: "Este año ellos han ____ (aprender) mucho español en clase.",
    translation: "Այս տարի նրանք դասարանում շատ իսպաներեն են սովորել:",
    translationRu: "В этом году они выучили много испанского на уроках.",
    options: ["aprendido", "aprendieron", "aprendiendo", "aprendían"],
    correctAnswer: "aprendido",
    verb: "aprender (Regular)",
    explanation: "Правильные глаголы на -ER в Pretérito Perfecto принимают окончание причастия -ido.",
    explanationArm: "-ER-ով վերջացող կանոնավոր բայերը Pretérito Perfecto-ում ստանում են -ido դերբայական վերջավորությունը:",
    isException: false
  },
  {
    id: "reg_3",
    tense: "indefinido",
    question: "Ayer yo ____ (hablar) con mi abuelo por teléfono.",
    translation: "Երեկ ես հեռախոսով խոսեցի պապիկիս հետ:",
    translationRu: "Вчера я поговорил(а) со своим дедушкой по телефону.",
    options: ["hablé", "hablo", "hablaba", "he hablado"],
    correctAnswer: "hablé",
    verb: "hablar (Regular)",
    explanation: "Правильные глаголы на -AR в Indefinido для формы 'Yo' имеют окончание '-é' (с ударением).",
    explanationArm: "-AR-ով վերջացող կանոնավոր բայերը Indefinido-ում «Yo»-ի համար ունեն «-é» վերջավորությունը (շեշտով):",
    isException: false
  },
  {
    id: "reg_4",
    tense: "indefinido",
    question: "El año pasado mi familia ____ (viajar) a Madrid.",
    translation: "Անցյալ տարի իմ ընտանիքը ճանապարհորդեց Մադրիդ:",
    translationRu: "В прошлом году моя семья совершила путешествие в Мадрид.",
    options: ["viajó", "viajé", "viajaba", "ha viajado"],
    correctAnswer: "viajó",
    verb: "viajar (Regular)",
    explanation: "В Indefinido регулярная форма él/ella для глаголов на -AR оканчивается на '-ó' с графическим ударением.",
    explanationArm: "Indefinido-ում -AR-ով վերջացող կանոնավոր բայերի él/ella ձևը վերջանում է «-ó»-ով՝ գրավոր շեշտով:",
    isException: false
  },
  {
    id: "reg_5",
    tense: "imperfecto",
    question: "Cuando éramos pequeños, nosotros ____ (vivir) en un pueblo azul.",
    translation: "Եբ փոքր էինք, մենք ապրում էինք կապույտ գյուղում:",
    translationRu: "Когда мы были маленькими, мы жили в синей деревне.",
    options: ["vivíamos", "vivimos", "vivían", "hemos vivido"],
    correctAnswer: "vivíamos",
    verb: "vivir (Regular)",
    explanation: "Регулярное окончание Imperfecto для глаголов на -IR в форме Nosotros — '-íamos' (всегда с ударением на 'í').",
    explanationArm: "-IR-ով վերջացող կանոնավոր բայերի Imperfecto-ի վերջավորությունը Nosotros ձևում «-íamos» է (միշտ «í»-ի շեշտով):",
    isException: false
  }
];
