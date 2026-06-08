import { Lesson, Quiz, Badge, StudentProfile } from './types';

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'first_steps',
    title: 'First Flight',
    description: 'Completed your first interactive lesson slide deck.',
    icon: 'Sparkles',
    color: 'from-amber-400 to-orange-500'
  },
  {
    id: 'maths_wizard',
    title: 'Equation Master',
    description: 'Achieve a perfect score of 100% on any Mathematics quiz.',
    icon: 'Calculator',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'science_titan',
    title: 'Atom Smasher',
    description: 'Complete the "Structure of an Atom" Science lesson.',
    icon: 'Atom',
    color: 'from-teal-500 to-emerald-500'
  },
  {
    id: 'english_expert',
    title: 'Poetry Scholar',
    description: 'Achieve 80% or higher in the "English Literature" module.',
    icon: 'BookOpen',
    color: 'from-fuchsia-500 to-pink-500'
  },
  {
    id: 'ss_pioneer',
    title: 'Time Traveler',
    description: 'Answer all ancient trade questions correctly on the first attempt.',
    icon: 'Compass',
    color: 'from-amber-600 to-amber-800'
  },
  {
    id: 'cs_guru',
    title: 'Net Cadet',
    description: 'Score 100% on the HTTP & Internet Protocols Computer Science course.',
    icon: 'Terminal',
    color: 'from-violet-500 to-indigo-600'
  },
  {
    id: 'streak_3',
    title: 'Consistency Star',
    description: 'Log in and study for 3 days in a row.',
    icon: 'Zap',
    color: 'from-red-500 to-orange-500'
  },
  {
    id: 'offline_champion',
    title: 'Offline Explorer',
    description: 'Safely queue data or study offline and synchronize successfully.',
    icon: 'WifiOff',
    color: 'from-purple-500 to-indigo-500'
  }
];

export const ALL_LESSONS: Lesson[] = [
  {
    id: 'math_fractions',
    title: 'Introduction to Fractions & Ratios',
    subject: 'Maths',
    gradeLevel: 'Grade 7',
    durationMinutes: 12,
    difficulty: 'Beginner',
    pointsReward: 40,
    slides: [
      'Welcome to Fractions! A fraction represents a part of a whole. The top number is the numerator (how many parts we have), and the bottom is the denominator (the total number of equal parts).',
      'Ratios compare numbers or quantities. For instance, if there are 2 apples and 3 oranges, the ratio of apples to oranges is 2:3. Think of it as a division relationship!',
      'When simplifying fractions, we divide both the numerator and the denominator by their greatest common divisor (GCD). For example, 4/8 simplifies to 1/2. Let\'s practice finding equivalents in the quiz next!'
    ]
  },
  {
    id: 'science_atoms',
    title: 'The Structure of an Atom',
    subject: 'Science',
    gradeLevel: 'Grade 8',
    durationMinutes: 15,
    difficulty: 'Intermediate',
    pointsReward: 50,
    slides: [
      'Everything in the physical universe is made of matter, and matter is made of atoms! An atom is the basic unit of a chemical element, consisting of a central nucleus surrounded by a cloud of negative electrons.',
      'The atomic nucleus is located at the absolute center of the atom. It is composed of protons, which hold a positive charge (+1), and neutrons, which carry zero charge (neutral). Together, they contain 99.9% of the atom\'s mass.',
      'Electrons are tiny, rapidly moving particles with a negative charge (-1) that orbit around the nucleus in empty shells. An atom is neutral when it contains an equal number of positive protons and negative electrons!'
    ]
  },
  {
    id: 'english_metaphors',
    title: 'Mastering Metaphors & Similes',
    subject: 'English',
    gradeLevel: 'Grade 6',
    durationMinutes: 10,
    difficulty: 'Beginner',
    pointsReward: 35,
    slides: [
      'To build highly engaging prose, writers use figurative language! Similes and metaphors are comparisons that color our sentences with vivid descriptions.',
      'A Simile is a direct comparison between two distinct things using the connector words "like" or "as". Example: "Her smile was as bright as the sun."',
      'A Metaphor is a direct assertion that one thing IS another completely, establishing a stronger symbolic identification. Example: "Time is a thief." It does not use "like" or "as"!'
    ]
  },
  {
    id: 'ss_ancient_trade',
    title: 'Ancient Civilizations & the Silk Road',
    subject: 'SS',
    gradeLevel: 'Grade 7',
    durationMinutes: 18,
    difficulty: 'Intermediate',
    pointsReward: 60,
    slides: [
      'Ancient civilizations emerged near major rivers for agricultural fertility. Mesopotamia thrived between the Tigris and Euphrates rivers, while Ancient Egypt bloomed along the Nile.',
      'Trade is what connected these distinct regions, driving the exchange of resources, languages, and philosophies. The most celebrated network was the Silk Road!',
      'The Silk Road was not a single paved highway, but an expansive 6,400-kilometer system of caravan trails across Asia and Europe, facilitating the trade of silk, spices, glassware, and ideas.'
    ]
  },
  {
    id: 'cs_internet_http',
    title: 'How the Internet Works & HTTP Protocols',
    subject: 'Computer Science',
    gradeLevel: 'Grade 8',
    durationMinutes: 14,
    difficulty: 'Advanced',
    pointsReward: 55,
    slides: [
      'The Internet is a globally connected networks of physical cables, routers, and servers. Each device connected to this web possesses a unique identifier called an IP address (Internet Protocol address).',
      'When you open a browser and type a URL, your device plays the role of a Client. It requests files (HTML, CSS, images) from a remote computer called a Server. This is the Client-Server architecture!',
      'HTTP (Hypertext Transfer Protocol) is the formal language clients and servers use to converse. Requests request pages and Server Response codes (like 200 OK or 404 Not Found) tell the browser the result of the inquiry!'
    ]
  }
];

export const ALL_QUIZZES: Quiz[] = [
  {
    id: 'quiz_math_fractions',
    lessonId: 'math_fractions',
    title: 'Fractions & Ratios Challenge',
    subject: 'Maths',
    xpReward: 100,
    questions: [
      {
        id: 'mq1',
        question: 'If you simplify the fraction 12/18 to its simplest form, what is the result?',
        options: ['1/2', '2/3', '3/4', '4/6'],
        correctAnswerIndex: 1,
        explanation: 'The greatest common divisor of 12 and 18 is 6. Dividing both by 6 yields 2 and 3, which equals 2/3.'
      },
      {
        id: 'mq2',
        question: 'There are 12 boys and 15 girls in a classroom. What is the simplified ratio of boys to girls?',
        options: ['12:15', '15:12', '4:5', '3:4'],
        correctAnswerIndex: 2,
        explanation: '12:15 can be simplified by dividing both parts by their common factor of 3, resulting in 4:5.'
      },
      {
        id: 'mq3',
        question: 'What constitutes the numerator in a fraction?',
        options: [
          'The bottom number, representing total equal slices',
          'The top number, representing parts currently held',
          'The multiplier of the final decimal value',
          'The fraction converter value'
        ],
        correctAnswerIndex: 1,
        explanation: 'The numerator represents how many equal parts or slices of the whole we are talking about, written at the top.'
      }
    ]
  },
  {
    id: 'quiz_science_atoms',
    lessonId: 'science_atoms',
    title: 'Atomic Structure Test',
    subject: 'Science',
    xpReward: 120,
    questions: [
      {
        id: 'sq1',
        question: 'Which of the following subatomic particles contains a positive chemical charge?',
        options: ['Electron', 'Proton', 'Neutron', 'Photon'],
        correctAnswerIndex: 1,
        explanation: 'Protons hold a positive electrical charge of +1 and reside inside the central nucleus.'
      },
      {
        id: 'sq2',
        question: 'What particles make up the central atomic nucleus?',
        options: ['Only electrons', 'Electrons and protons', 'Protons and neutrons', 'Electrons and neutrons'],
        correctAnswerIndex: 2,
        explanation: 'Protons and neutrons occupy the core nucleus of an atom, forming almost its entire physical mass.'
      },
      {
        id: 'sq3',
        question: 'An atom has 8 protons and a neutral electricity state. How many electrons does it orbit?',
        options: ['4', '8', '16', '0'],
        correctAnswerIndex: 1,
        explanation: 'For an atom to remain perfectly electrically neutral, it must contain an equal number of positive protons and negative electrons (8 protons = 8 electrons).'
      }
    ]
  },
  {
    id: 'quiz_english_metaphors',
    lessonId: 'english_metaphors',
    title: 'Metaphors vs Similes',
    subject: 'English',
    xpReward: 90,
    questions: [
      {
        id: 'eq1',
        question: 'Which of the following sentences utilizes a Metaphor?',
        options: [
          'He ran as fast as the wind.',
          'The bedroom was like an oven.',
          'The classroom was a circus of shouting children.',
          'She swam gracefully as a dolphin.'
        ],
        correctAnswerIndex: 2,
        explanation: '"The classroom was a circus" is a metaphor because it asserts one thing IS the other directly without using "like" or "as".'
      },
      {
        id: 'eq2',
        question: 'Identify the connector words that turn comparison prose into a Simile.',
        options: ['is / are', 'like / as', 'more / than', 'because / of'],
        correctAnswerIndex: 1,
        explanation: 'A simile is characteristically identified by using connector words "like" or "as" to establish the comparative link.'
      }
    ]
  },
  {
    id: 'quiz_ss_ancient_trade',
    lessonId: 'ss_ancient_trade',
    title: 'Ancient Trade Routes',
    subject: 'SS',
    xpReward: 110,
    questions: [
      {
        id: 'hq1',
        question: 'Between which two rivers did the ancient civilization of Mesopotamia thrive?',
        options: [
          'Nile and Indus',
          'Tigris and Euphrates',
          'Yangtze and Yellow Rivers',
          'Danube and Rhine'
        ],
        correctAnswerIndex: 1,
        explanation: 'Mesopotamia (frequently translated as "land between the rivers") grew fertile between the Tigris and Euphrates rivers.'
      },
      {
        id: 'hq2',
        question: 'True or False: The Silk Road was a single, continuous stone-paved superhighway.',
        options: [
          'True: Built by dynastic empires to connect ports directly',
          'False: It was an extensive 6,400km network of desert and mountain trails'
        ],
        correctAnswerIndex: 1,
        explanation: 'The Silk Road was a complex, adaptive web of trade loops, rugged trails, and sea courses rather than an individual paved highway.'
      }
    ]
  },
  {
    id: 'quiz_cs_internet_http',
    lessonId: 'cs_internet_http',
    title: 'HTTP Protocols Challenge',
    subject: 'Computer Science',
    xpReward: 130,
    questions: [
      {
        id: 'cq1',
        question: 'What is the acronym for the protocol clients and servers use to request and serve web files?',
        options: ['HTML', 'HTTP', 'SMTP', 'URL'],
        correctAnswerIndex: 1,
        explanation: 'HTTP stands for Hypertext Transfer Protocol. It is the language of communication between web browsers and web servers.'
      },
      {
        id: 'cq2',
        question: 'What does a response status code of 404 from a web server mean?',
        options: [
          'The webpage loaded successfully',
          'The client holds duplicate IP addresses',
          'The requested file/resources could not be found on the server',
          'The web server has crashed or failed'
        ],
        correctAnswerIndex: 2,
        explanation: 'Code 404 is the uniform HTTP status designating that the requested location or resource does not exist on that server.'
      }
    ]
  }
];

export const INITIAL_STUDENTS: StudentProfile[] = [
  {
    id: 'stud_alex',
    name: 'Alex Rivera',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    email: 'alex.rivera@hillsideschool.edu',
    points: 1240,
    streak: 6,
    level: 4,
    xp: 340,
    xpToNextLevel: 500,
    badges: [
      { ...INITIAL_BADGES[0], unlockedAt: '2026-06-01' },
      { ...INITIAL_BADGES[1], unlockedAt: '2026-06-03' },
      { ...INITIAL_BADGES[3], unlockedAt: '2026-06-05' }
    ],
    completedQuizzes: {
      'quiz_math_fractions': 100,
      'quiz_english_metaphors': 85
    },
    subjectPerformance: {
      'Maths': { averageScore: 95, lessonsCompleted: 1, totalLessons: 1, grade: 'A' },
      'Science': { averageScore: 0, lessonsCompleted: 0, totalLessons: 1, grade: 'N/A' },
      'English': { averageScore: 85, lessonsCompleted: 1, totalLessons: 1, grade: 'B' },
      'SS': { averageScore: 0, lessonsCompleted: 0, totalLessons: 1, grade: 'N/A' },
      'Computer Science': { averageScore: 0, lessonsCompleted: 0, totalLessons: 1, grade: 'N/A' }
    }
  },
  {
    id: 'stud_jamia',
    name: 'Jamia Jenkins',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150',
    email: 'jamia.j@hillsideschool.edu',
    points: 1350,
    streak: 8,
    level: 4,
    xp: 450,
    xpToNextLevel: 500,
    badges: [
      { ...INITIAL_BADGES[0], unlockedAt: '2026-06-01' },
      { ...INITIAL_BADGES[2], unlockedAt: '2026-06-04' },
      { ...INITIAL_BADGES[5], unlockedAt: '2026-06-07' }
    ],
    completedQuizzes: {
      'quiz_science_atoms': 100,
      'quiz_cs_internet_http': 100
    },
    subjectPerformance: {
      'Maths': { averageScore: 0, lessonsCompleted: 0, totalLessons: 1, grade: 'N/A' },
      'Science': { averageScore: 100, lessonsCompleted: 1, totalLessons: 1, grade: 'A' },
      'English': { averageScore: 0, lessonsCompleted: 0, totalLessons: 1, grade: 'N/A' },
      'SS': { averageScore: 0, lessonsCompleted: 0, totalLessons: 1, grade: 'N/A' },
      'Computer Science': { averageScore: 100, lessonsCompleted: 1, totalLessons: 1, grade: 'A' }
    }
  },
  {
    id: 'stud_marcus',
    name: 'Marcus Chen',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150',
    email: 'm.chen@hillsideschool.edu',
    points: 480,
    streak: 1,
    level: 2,
    xp: 180,
    xpToNextLevel: 300,
    badges: [
      { ...INITIAL_BADGES[0], unlockedAt: '2026-06-05' }
    ],
    completedQuizzes: {
      'quiz_math_fractions': 50
    },
    subjectPerformance: {
      'Maths': { averageScore: 50, lessonsCompleted: 1, totalLessons: 1, grade: 'D' }, // Struggle Flag!
      'Science': { averageScore: 0, lessonsCompleted: 0, totalLessons: 1, grade: 'N/A' },
      'English': { averageScore: 0, lessonsCompleted: 0, totalLessons: 1, grade: 'N/A' },
      'SS': { averageScore: 0, lessonsCompleted: 0, totalLessons: 1, grade: 'N/A' },
      'Computer Science': { averageScore: 0, lessonsCompleted: 0, totalLessons: 1, grade: 'N/A' }
    }
  },
  {
    id: 'stud_elena',
    name: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    email: 'elena.rostova@hillsideschool.edu',
    points: 1560,
    streak: 12,
    level: 5,
    xp: 60,
    xpToNextLevel: 600,
    badges: [
      { ...INITIAL_BADGES[0], unlockedAt: '2026-05-28' },
      { ...INITIAL_BADGES[1], unlockedAt: '2026-05-30' },
      { ...INITIAL_BADGES[3], unlockedAt: '2026-06-02' },
      { ...INITIAL_BADGES[4], unlockedAt: '2026-06-05' }
    ],
    completedQuizzes: {
      'quiz_math_fractions': 100,
      'quiz_english_metaphors': 100,
      'quiz_ss_ancient_trade': 100
    },
    subjectPerformance: {
      'Maths': { averageScore: 100, lessonsCompleted: 1, totalLessons: 1, grade: 'A' },
      'Science': { averageScore: 0, lessonsCompleted: 0, totalLessons: 1, grade: 'N/A' },
      'English': { averageScore: 100, lessonsCompleted: 1, totalLessons: 1, grade: 'A' },
      'SS': { averageScore: 100, lessonsCompleted: 1, totalLessons: 1, grade: 'A' },
      'Computer Science': { averageScore: 0, lessonsCompleted: 0, totalLessons: 1, grade: 'N/A' }
    }
  },
  {
    id: 'stud_devon',
    name: 'Devon Keats',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    email: 'devon.k@hillsideschool.edu',
    points: 390,
    streak: 2,
    level: 2,
    xp: 90,
    xpToNextLevel: 300,
    badges: [
      { ...INITIAL_BADGES[0], unlockedAt: '2026-06-06' }
    ],
    completedQuizzes: {
      'quiz_english_metaphors': 45
    },
    subjectPerformance: {
      'Maths': { averageScore: 0, lessonsCompleted: 0, totalLessons: 1, grade: 'N/A' },
      'Science': { averageScore: 0, lessonsCompleted: 0, totalLessons: 1, grade: 'N/A' },
      'English': { averageScore: 45, lessonsCompleted: 1, totalLessons: 1, grade: 'D' }, // Struggle Flag!
      'SS': { averageScore: 0, lessonsCompleted: 0, totalLessons: 1, grade: 'N/A' },
      'Computer Science': { averageScore: 0, lessonsCompleted: 0, totalLessons: 1, grade: 'N/A' }
    }
  }
];

export const GRADE_THRESHOLDS = [
  { text: 'A', min: 90, color: 'text-emerald-600 bg-emerald-50' },
  { text: 'B', min: 80, color: 'text-blue-600 bg-blue-50' },
  { text: 'C', min: 70, color: 'text-amber-600 bg-amber-50' },
  { text: 'D', min: 50, color: 'text-orange-600 bg-orange-50' },
  { text: 'F', min: 0, color: 'text-red-600 bg-red-50' }
];

export function getGradeFromScore(score: number): string {
  if (score <= 0) return 'N/A';
  for (const grade of GRADE_THRESHOLDS) {
    if (score >= grade.min) return grade.text;
  }
  return 'F';
}
