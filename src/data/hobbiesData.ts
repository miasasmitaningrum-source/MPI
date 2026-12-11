export type HobbyId =
  | 'reading'
  | 'singing'
  | 'dancing'
  | 'swimming'
  | 'cycling'
  | 'drawing'
  | 'playing-football'
  | 'playing-badminton'
  | 'cooking'
  | 'gardening';

export interface HobbyItem {
  id: HobbyId;
  english: string;
  indonesian: string;
  pronunciation: string;
  exampleSentence: string;
  exampleIndonesian: string;
  clue: string;
  pastelBg: string;
  pastelBorder: string;
  accentText: string;
}

export const GENERATED_IMAGES = {
  cover: '/src/assets/images/cover_hobbies_scene_1796971616986.jpg',
  teacher: '/src/assets/images/teacher_guide_3d_1796971617487.jpg',
  objectives: '/src/assets/images/learning_objectives_3d_1796971618220.jpg',
  dialogue: '/src/assets/images/student_dialogue_3d_1796971616922.jpg',
  speaking: '/src/assets/images/student_speaking_3d_1796971620302.jpg',
  celebration: '/src/assets/images/celebration_trophy_3d_1796971617693.jpg',
} as const;

export const HOBBIES_LIST: HobbyItem[] = [
  {
    id: 'reading',
    english: 'Reading',
    indonesian: 'Membaca',
    pronunciation: '/ˈriː.dɪŋ/',
    exampleSentence: 'My hobby is reading storybooks.',
    exampleIndonesian: 'Hobiku adalah membaca buku cerita.',
    clue: 'You do this with a book, comic, or magazine.',
    pastelBg: 'bg-sky-50',
    pastelBorder: 'border-sky-200',
    accentText: 'text-sky-700',
  },
  {
    id: 'singing',
    english: 'Singing',
    indonesian: 'Bernyanyi',
    pronunciation: '/ˈsɪŋ.ɪŋ/',
    exampleSentence: 'Sinta likes singing her favorite song.',
    exampleIndonesian: 'Sinta suka menyanyikan lagu kesukaannya.',
    clue: 'You use your voice and a microphone to make music.',
    pastelBg: 'bg-rose-50',
    pastelBorder: 'border-rose-200',
    accentText: 'text-rose-700',
  },
  {
    id: 'dancing',
    english: 'Dancing',
    indonesian: 'Menari',
    pronunciation: '/ˈdɑːn.sɪŋ/',
    exampleSentence: 'They enjoy dancing to cheerful music.',
    exampleIndonesian: 'Mereka senang menari mengikuti musik ceria.',
    clue: 'You move your body happily with the rhythm of music.',
    pastelBg: 'bg-amber-50',
    pastelBorder: 'border-amber-200',
    accentText: 'text-amber-700',
  },
  {
    id: 'swimming',
    english: 'Swimming',
    indonesian: 'Berenang',
    pronunciation: '/ˈswɪm.ɪŋ/',
    exampleSentence: 'Bima goes swimming every Sunday morning.',
    exampleIndonesian: 'Bima pergi berenang setiap Minggu pagi.',
    clue: 'You wear goggles and move through the water in a pool.',
    pastelBg: 'bg-cyan-50',
    pastelBorder: 'border-cyan-200',
    accentText: 'text-cyan-700',
  },
  {
    id: 'cycling',
    english: 'Cycling',
    indonesian: 'Bersepeda',
    pronunciation: '/ˈsaɪ.klɪŋ/',
    exampleSentence: 'I like cycling in the park with friends.',
    exampleIndonesian: 'Aku suka bersepeda di taman bersama teman-teman.',
    clue: 'You wear a helmet and ride on two wheels.',
    pastelBg: 'bg-emerald-50',
    pastelBorder: 'border-emerald-200',
    accentText: 'text-emerald-700',
  },
  {
    id: 'drawing',
    english: 'Drawing',
    indonesian: 'Menggambar',
    pronunciation: '/ˈdrɔː.ɪŋ/',
    exampleSentence: 'Nadia is drawing a sunny mountain.',
    exampleIndonesian: 'Nadia sedang menggambar gunung yang cerah.',
    clue: 'You use pencils, crayons, or paint on paper.',
    pastelBg: 'bg-violet-50',
    pastelBorder: 'border-violet-200',
    accentText: 'text-violet-700',
  },
  {
    id: 'playing-football',
    english: 'Playing football',
    indonesian: 'Bermain sepak bola',
    pronunciation: '/ˈpleɪ.ɪŋ ˈfʊt.bɔːl/',
    exampleSentence: 'Rafi likes playing football on the field.',
    exampleIndonesian: 'Rafi suka bermain sepak bola di lapangan.',
    clue: 'You kick a round ball into the goal with your team.',
    pastelBg: 'bg-lime-50',
    pastelBorder: 'border-lime-200',
    accentText: 'text-lime-700',
  },
  {
    id: 'playing-badminton',
    english: 'Playing badminton',
    indonesian: 'Bermain bulu tangkis',
    pronunciation: '/ˈpleɪ.ɪŋ ˈbæd.mɪn.tən/',
    exampleSentence: 'My brother loves playing badminton.',
    exampleIndonesian: 'Kakakku suka bermain bulu tangkis.',
    clue: 'You use a racket to hit a shuttlecock over a net.',
    pastelBg: 'bg-teal-50',
    pastelBorder: 'border-teal-200',
    accentText: 'text-teal-700',
  },
  {
    id: 'cooking',
    english: 'Cooking',
    indonesian: 'Memasak',
    pronunciation: '/ˈkʊk.ɪŋ/',
    exampleSentence: 'Dina likes cooking yummy pancakes.',
    exampleIndonesian: 'Dina suka memasak panekuk yang lezat.',
    clue: 'You wear an apron and prepare tasty food in the kitchen.',
    pastelBg: 'bg-orange-50',
    pastelBorder: 'border-orange-200',
    accentText: 'text-orange-700',
  },
  {
    id: 'gardening',
    english: 'Gardening',
    indonesian: 'Berkebun',
    pronunciation: '/ˈɡɑː.dən.ɪŋ/',
    exampleSentence: 'Grandma and I enjoy gardening together.',
    exampleIndonesian: 'Nenek dan aku senang berkebun bersama.',
    clue: 'You plant seeds and water colorful flowers outside.',
    pastelBg: 'bg-green-50',
    pastelBorder: 'border-green-200',
    accentText: 'text-green-700',
  },
];

export const LEARNING_OBJECTIVES = [
  {
    number: '01',
    english: 'Recognize different kinds of hobbies.',
    indonesian: 'Mengenal berbagai macam kegemaran atau hobi.',
  },
  {
    number: '02',
    english: 'Mention hobbies in English.',
    indonesian: 'Menyebutkan berbagai nama hobi dalam bahasa Inggris dengan tepat.',
  },
  {
    number: '03',
    english: 'Ask and answer questions about hobbies.',
    indonesian: 'Bertanya dan menjawab pertanyaan sederhana tentang hobi.',
  },
  {
    number: '04',
    english: 'Make simple sentences about hobbies.',
    indonesian: 'Membuat kalimat sederhana untuk menceritakan hobi diri sendiri.',
  },
];

export interface DialogueSample {
  id: string;
  title: string;
  subtitle: string;
  speakerA: string;
  speakerB: string;
  lineA: string;
  lineB: string;
  translationA: string;
  translationB: string;
  tip: string;
}

export const USEFUL_EXPRESSIONS: DialogueSample[] = [
  {
    id: 'ask-hobby',
    title: 'Asking About a Hobby',
    subtitle: 'Menanyakan Hobi',
    speakerA: 'Budi',
    speakerB: 'Sari',
    lineA: 'What is your hobby?',
    lineB: 'My hobby is reading.',
    translationA: 'Apa hobimu?',
    translationB: 'Hobiku adalah membaca.',
    tip: 'Use "My hobby is + hobby" to answer clearly.',
  },
  {
    id: 'yes-no-hobby',
    title: 'Asking Yes / No Questions',
    subtitle: 'Pertanyaan Ya / Tidak',
    speakerA: 'Dina',
    speakerB: 'Rafi',
    lineA: 'Do you like swimming?',
    lineB: "Yes, I do. / No, I don't.",
    translationA: 'Apakah kamu suka berenang?',
    translationB: 'Ya, aku suka. / Tidak, aku tidak suka.',
    tip: 'Say "Yes, I do." if you like it, or "No, I don\'t." if you do not.',
  },
  {
    id: 'like-doing',
    title: 'Asking What Someone Likes Doing',
    subtitle: 'Menanyakan Kegiatan Favorit',
    speakerA: 'Lani',
    speakerB: 'Edo',
    lineA: 'What do you like doing?',
    lineB: 'I like playing football.',
    translationA: 'Apa yang kamu suka lakukan?',
    translationB: 'Aku suka bermain sepak bola.',
    tip: 'Use "I like + verb-ing" to tell people what you enjoy.',
  },
];

export interface PracticeChoiceQuestion {
  id: string;
  hobbyId: HobbyId;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export const PRACTICE_CHOOSE_QUESTIONS: PracticeChoiceQuestion[] = [
  {
    id: 'pc-1',
    hobbyId: 'cycling',
    question: 'Look at the picture. What hobby is this?',
    options: ['Swimming', 'Cycling', 'Cooking', 'Reading'],
    correctAnswer: 'Cycling',
    explanation: 'Cycling means riding a bicycle (bersepeda).',
  },
  {
    id: 'pc-2',
    hobbyId: 'playing-badminton',
    question: 'A: What do you like doing? B: I like ...',
    options: ['playing badminton', 'gardening', 'singing', 'drawing'],
    correctAnswer: 'playing badminton',
    explanation: 'You use a racket and shuttlecock when playing badminton.',
  },
  {
    id: 'pc-3',
    hobbyId: 'cooking',
    question: 'Dina is in the kitchen with an apron. Her hobby is ...',
    options: ['Dancing', 'Cooking', 'Playing football', 'Swimming'],
    correctAnswer: 'Cooking',
    explanation: 'Cooking means preparing food in the kitchen (memasak).',
  },
  {
    id: 'pc-4',
    hobbyId: 'gardening',
    question: 'Watering flowers and planting seeds is called ...',
    options: ['Gardening', 'Reading', 'Singing', 'Cycling'],
    correctAnswer: 'Gardening',
    explanation: 'Gardening means taking care of plants and flowers (berkebun).',
  },
];

export interface PracticeCompleteQuestion {
  id: string;
  hobbyId: HobbyId;
  beforeBlank: string;
  afterBlank: string;
  wordBank: string[];
  correctWord: string;
  translation: string;
}

export const PRACTICE_COMPLETE_QUESTIONS: PracticeCompleteQuestion[] = [
  {
    id: 'pcomp-1',
    hobbyId: 'reading',
    beforeBlank: 'My hobby is',
    afterBlank: 'storybooks.',
    wordBank: ['reading', 'swimming', 'cooking', 'cycling'],
    correctWord: 'reading',
    translation: 'Hobiku adalah membaca buku cerita.',
  },
  {
    id: 'pcomp-2',
    hobbyId: 'swimming',
    beforeBlank: 'Do you',
    afterBlank: 'swimming?',
    wordBank: ['is', 'like', 'are', 'hobby'],
    correctWord: 'like',
    translation: 'Apakah kamu suka berenang?',
  },
  {
    id: 'pcomp-3',
    hobbyId: 'playing-football',
    beforeBlank: 'Edo likes',
    afterBlank: 'football after school.',
    wordBank: ['singing', 'drawing', 'playing', 'gardening'],
    correctWord: 'playing',
    translation: 'Edo suka bermain sepak bola sepulang sekolah.',
  },
  {
    id: 'pcomp-4',
    hobbyId: 'singing',
    beforeBlank: 'What is your',
    afterBlank: '? My hobby is singing.',
    wordBank: ['hobby', 'school', 'book', 'pool'],
    correctWord: 'hobby',
    translation: 'Apa hobimu? Hobiku adalah bernyanyi.',
  },
];

export interface PracticeGuessQuestion {
  id: string;
  hobbyId: HobbyId;
  riddle: string;
  options: string[];
  correctAnswer: string;
}

export const PRACTICE_GUESS_QUESTIONS: PracticeGuessQuestion[] = [
  {
    id: 'pg-1',
    hobbyId: 'drawing',
    riddle: 'I have colorful crayons and paper. I make pictures of mountains and trees. What is my hobby?',
    options: ['Drawing', 'Cooking', 'Swimming', 'Gardening'],
    correctAnswer: 'Drawing',
  },
  {
    id: 'pg-2',
    hobbyId: 'dancing',
    riddle: 'I turn on cheerful music and move my arms and feet happily to the beat. What is my hobby?',
    options: ['Reading', 'Dancing', 'Cycling', 'Playing football'],
    correctAnswer: 'Dancing',
  },
  {
    id: 'pg-3',
    hobbyId: 'playing-football',
    riddle: 'I wear sports shoes on a green field and kick the ball into the goal! What is my hobby?',
    options: ['Playing badminton', 'Singing', 'Playing football', 'Cooking'],
    correctAnswer: 'Playing football',
  },
  {
    id: 'pg-4',
    hobbyId: 'swimming',
    riddle: 'I wear goggles and jump into a cool blue pool to move in the water. What is my hobby?',
    options: ['Swimming', 'Gardening', 'Reading', 'Drawing'],
    correctAnswer: 'Swimming',
  },
];

export interface QuizQuestion {
  id: number;
  hobbyId: HobbyId;
  question: string;
  options: string[];
  correctIndex: number;
  feedbackNote: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    hobbyId: 'reading',
    question: 'Look at the picture! What is her hobby?',
    options: ['Reading', 'Cooking', 'Swimming', 'Cycling'],
    correctIndex: 0,
    feedbackNote: 'Reading = membaca.',
  },
  {
    id: 2,
    hobbyId: 'singing',
    question: 'Beni holds a microphone and loves music. His hobby is ...',
    options: ['Drawing', 'Singing', 'Gardening', 'Playing football'],
    correctIndex: 1,
    feedbackNote: 'Singing = bernyanyi.',
  },
  {
    id: 3,
    hobbyId: 'cycling',
    question: 'Look at the picture. What does Rani like doing in the park?',
    options: ['Dancing', 'Cooking', 'Cycling', 'Reading'],
    correctIndex: 2,
    feedbackNote: 'Cycling = bersepeda.',
  },
  {
    id: 4,
    hobbyId: 'playing-badminton',
    question: 'You need a racket and a shuttlecock for ...',
    options: ['Playing football', 'Swimming', 'Drawing', 'Playing badminton'],
    correctIndex: 3,
    feedbackNote: 'Playing badminton = bermain bulu tangkis.',
  },
  {
    id: 5,
    hobbyId: 'swimming',
    question: 'A: Do you like swimming?\nB: Yes, ...',
    options: ['I do', 'I am', 'you is', 'she do'],
    correctIndex: 0,
    feedbackNote: 'Questions starting with "Do you...?" are answered with "Yes, I do." or "No, I don\'t."',
  },
  {
    id: 6,
    hobbyId: 'drawing',
    question: 'Look at the easel and paintbrushes. Her hobby is ...',
    options: ['Singing', 'Drawing', 'Cooking', 'Gardening'],
    correctIndex: 1,
    feedbackNote: 'Drawing = menggambar.',
  },
  {
    id: 7,
    hobbyId: 'cooking',
    question: 'Mother and Lani are making soup in the kitchen. They enjoy ...',
    options: ['Cycling', 'Dancing', 'Cooking', 'Playing badminton'],
    correctIndex: 2,
    feedbackNote: 'Cooking = memasak.',
  },
  {
    id: 8,
    hobbyId: 'gardening',
    question: 'Look at the watering can and flowers! What is this hobby?',
    options: ['Reading', 'Swimming', 'Playing football', 'Gardening'],
    correctIndex: 3,
    feedbackNote: 'Gardening = berkebun.',
  },
  {
    id: 9,
    hobbyId: 'playing-football',
    question: 'A: What do you like doing?\nB: I like ...',
    options: ['playing football', 'reading a pool', 'cooking a bicycle', 'singing a racket'],
    correctIndex: 0,
    feedbackNote: 'I like playing football = Aku suka bermain sepak bola.',
  },
  {
    id: 10,
    hobbyId: 'dancing',
    question: 'Look at the picture! She moves happily with music. Her hobby is ...',
    options: ['Swimming', 'Dancing', 'Gardening', 'Reading'],
    correctIndex: 1,
    feedbackNote: 'Dancing = menari.',
  },
];

export const SPEAKING_REASONS = [
  'it is fun and exciting',
  'it makes me happy',
  'it keeps my body healthy',
  'I can do it with my friends',
  'I learn new things every day',
];
