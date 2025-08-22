import { 
  User, Student, Teacher, Parent, Subject, Class, Quiz, Question, QuizAttempt, Assignment, Grade, Notification,
  Siswa, Kelas, Materi, Soal, Kuis, HasilPerSoal, Analisis, JawabanSiswa, HasilQuizSiswa, 
  Anak, KuisRingkas, DetailKuisAnak
} from '@/types'

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Budi Santoso',
    email: 'budi.guru@adaptivin.com',
    role: 'guru',
    avatar: '/avatars/teacher-1.jpg',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-12-20')
  },
  {
    id: '2',
    name: 'Siti Rahma',
    email: 'siti.siswa@adaptivin.com',
    role: 'siswa',
    avatar: '/avatars/student-1.jpg',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-12-20')
  },
  {
    id: '3',
    name: 'Ahmad Wijaya',
    email: 'ahmad.ortu@adaptivin.com',
    role: 'ortu',
    avatar: '/avatars/parent-1.jpg',
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-12-20')
  }
]

// Mock Students
export const mockStudents: Student[] = [
  {
    id: '2',
    name: 'Siti Rahma',
    email: 'siti.siswa@adaptivin.com',
    class: '10A',
    parentId: '3',
    subjects: ['mat-001', 'fis-001', 'kim-001'],
    avatar: '/avatars/student-1.jpg'
  },
  {
    id: '4',
    name: 'Dina Permata',
    email: 'dina.siswa@adaptivin.com',
    class: '10A',
    parentId: '5',
    subjects: ['mat-001', 'fis-001', 'bio-001'],
    avatar: '/avatars/student-2.jpg'
  },
  {
    id: '6',
    name: 'Rizky Pratama',
    email: 'rizky.siswa@adaptivin.com',
    class: '10B',
    subjects: ['mat-001', 'ipa-001', 'ing-001'],
    avatar: '/avatars/student-3.jpg'
  }
]

// Mock Teachers
export const mockTeachers: Teacher[] = [
  {
    id: '1',
    name: 'Budi Santoso',
    email: 'budi.guru@adaptivin.com',
    subjects: ['mat-001', 'fis-001'],
    classes: ['10A', '10B', '11A'],
    avatar: '/avatars/teacher-1.jpg'
  },
  {
    id: '7',
    name: 'Rina Maharani',
    email: 'rina.guru@adaptivin.com',
    subjects: ['bio-001', 'kim-001'],
    classes: ['10A', '11B'],
    avatar: '/avatars/teacher-2.jpg'
  }
]

// Mock Parents
export const mockParents: Parent[] = [
  {
    id: '3',
    name: 'Ahmad Wijaya',
    email: 'ahmad.ortu@adaptivin.com',
    children: [mockStudents[0]],
    avatar: '/avatars/parent-1.jpg'
  },
  {
    id: '5',
    name: 'Fatimah Zahra',
    email: 'fatimah.ortu@adaptivin.com',
    children: [mockStudents[1]],
    avatar: '/avatars/parent-2.jpg'
  }
]

// Mock Subjects
export const mockSubjects: Subject[] = [
  {
    id: 'mat-001',
    name: 'Matematika',
    code: 'MAT',
    description: 'Matematika Kelas 10',
    teacherId: '1',
    color: '#2563eb'
  },
  {
    id: 'fis-001',
    name: 'Fisika',
    code: 'FIS',
    description: 'Fisika Kelas 10',
    teacherId: '1',
    color: '#059669'
  },
  {
    id: 'kim-001',
    name: 'Kimia',
    code: 'KIM',
    description: 'Kimia Kelas 10',
    teacherId: '7',
    color: '#dc2626'
  },
  {
    id: 'bio-001',
    name: 'Biologi',
    code: 'BIO',
    description: 'Biologi Kelas 10',
    teacherId: '7',
    color: '#16a34a'
  }
]

// Mock Questions
export const mockQuestions: Question[] = [
  {
    id: 'q1',
    text: 'Berapa hasil dari 2 + 2?',
    type: 'multiple_choice',
    options: ['3', '4', '5', '6'],
    correctAnswer: 1,
    points: 10,
    explanation: '2 + 2 = 4'
  },
  {
    id: 'q2',
    text: 'Apakah bumi itu bulat?',
    type: 'true_false',
    options: ['Benar', 'Salah'],
    correctAnswer: 0,
    points: 5,
    explanation: 'Bumi berbentuk bulat (sphere)'
  },
  {
    id: 'q3',
    text: 'Sebutkan rumus luas lingkaran!',
    type: 'short_answer',
    correctAnswer: 'π × r²',
    points: 15,
    explanation: 'Luas lingkaran = π × r² dimana r adalah jari-jari'
  }
]

// Mock Quizzes
export const mockQuizzes: Quiz[] = [
  {
    id: 'quiz-001',
    title: 'Kuis Matematika Dasar',
    description: 'Kuis untuk mengukur pemahaman matematika dasar',
    subjectId: 'mat-001',
    teacherId: '1',
    questions: mockQuestions,
    timeLimit: 30,
    totalPoints: 30,
    status: 'published',
    createdAt: new Date('2024-12-15'),
    dueDate: new Date('2024-12-25')
  },
  {
    id: 'quiz-002',
    title: 'Kuis Fisika - Gerak Lurus',
    description: 'Kuis tentang konsep gerak lurus beraturan',
    subjectId: 'fis-001',
    teacherId: '1',
    questions: mockQuestions.slice(0, 2),
    timeLimit: 20,
    totalPoints: 15,
    status: 'draft',
    createdAt: new Date('2024-12-18')
  }
]

// Mock Quiz Attempts
export const mockQuizAttempts: QuizAttempt[] = [
  {
    id: 'attempt-001',
    quizId: 'quiz-001',
    studentId: '2',
    answers: [
      { questionId: 'q1', answer: 1, isCorrect: true, points: 10 },
      { questionId: 'q2', answer: 0, isCorrect: true, points: 5 },
      { questionId: 'q3', answer: 'π × r²', isCorrect: true, points: 15 }
    ],
    score: 30,
    startedAt: new Date('2024-12-20T10:00:00'),
    submittedAt: new Date('2024-12-20T10:25:00'),
    timeSpent: 1500 // 25 minutes in seconds
  }
]

// Mock Assignments
export const mockAssignments: Assignment[] = [
  {
    id: 'assign-001',
    title: 'Tugas Matematika - Aljabar',
    description: 'Kerjakan soal-soal aljabar pada buku halaman 45-50',
    subjectId: 'mat-001',
    teacherId: '1',
    classId: '10A',
    dueDate: new Date('2024-12-30'),
    totalPoints: 100,
    status: 'published',
    createdAt: new Date('2024-12-15')
  },
  {
    id: 'assign-002',
    title: 'Praktikum Fisika - Gerak',
    description: 'Lakukan eksperimen gerak lurus dan buat laporan',
    subjectId: 'fis-001',
    teacherId: '1',
    classId: '10A',
    dueDate: new Date('2025-01-05'),
    totalPoints: 80,
    status: 'published',
    createdAt: new Date('2024-12-18')
  }
]

// Mock Grades
export const mockGrades: Grade[] = [
  {
    id: 'grade-001',
    studentId: '2',
    quizId: 'quiz-001',
    score: 30,
    maxScore: 30,
    feedback: 'Excellent work! Perfect score.',
    gradedAt: new Date('2024-12-20'),
    gradedBy: '1'
  },
  {
    id: 'grade-002',
    studentId: '2',
    assignmentId: 'assign-001',
    score: 85,
    maxScore: 100,
    feedback: 'Good understanding, but some calculation errors.',
    gradedAt: new Date('2024-12-19'),
    gradedBy: '1'
  }
]

// Mock Notifications
export const mockNotifications: Notification[] = [
  {
    id: 'notif-001',
    userId: '2',
    title: 'Kuis Baru Tersedia',
    message: 'Kuis Matematika Dasar telah dipublikasikan',
    type: 'info',
    read: false,
    createdAt: new Date('2024-12-20T09:00:00'),
    link: '/siswa/quiz/quiz-001'
  },
  {
    id: 'notif-002',
    userId: '2',
    title: 'Tugas Telah Dinilai',
    message: 'Tugas Matematika - Aljabar telah dinilai (85/100)',
    type: 'success',
    read: true,
    createdAt: new Date('2024-12-19T15:30:00'),
    link: '/siswa/grades'
  },
  {
    id: 'notif-003',
    userId: '3',
    title: 'Laporan Mingguan',
    message: 'Laporan perkembangan anak tersedia',
    type: 'info',
    read: false,
    createdAt: new Date('2024-12-20T08:00:00'),
    link: '/ortu/reports'
  }
]

// Mock Classes
export const mockClasses: Class[] = [
  {
    id: '10A',
    name: '10A',
    grade: 10,
    students: mockStudents.filter(s => s.class === '10A'),
    subjects: mockSubjects
  },
  {
    id: '10B',
    name: '10B',
    grade: 10,
    students: mockStudents.filter(s => s.class === '10B'),
    subjects: mockSubjects
  }
]

// MVP Mock Data for Guru
export const mockSiswa: Siswa[] = [
  {
    id: '1',
    nama: 'Siti Rahma',
    email: 'siti.rahma@email.com',
    bergabungPada: '2024-09-01'
  },
  {
    id: '2',
    nama: 'Dina Permata',
    email: 'dina.permata@email.com',
    bergabungPada: '2024-09-01'
  },
  {
    id: '3',
    nama: 'Rizky Pratama',
    email: 'rizky.pratama@email.com',
    bergabungPada: '2024-09-02'
  },
  {
    id: '4',
    nama: 'Ahmad Fadli',
    email: 'ahmad.fadli@email.com',
    bergabungPada: '2024-09-03'
  }
]

export const mockKelas: Kelas[] = [
  {
    id: 'kelas-1',
    nama: 'Matematika 10A',
    kode: 'MAT10A',
    siswaCount: 25,
    materiCount: 8,
    siswa: mockSiswa.slice(0, 2)
  },
  {
    id: 'kelas-2',
    nama: 'Fisika 10A',
    kode: 'FIS10A',
    siswaCount: 23,
    materiCount: 6,
    siswa: mockSiswa.slice(0, 3)
  },
  {
    id: 'kelas-3',
    nama: 'Matematika 10B',
    kode: 'MAT10B',
    siswaCount: 27,
    materiCount: 7,
    siswa: mockSiswa
  }
]

export const mockMateri: Materi[] = [
  {
    id: 'materi-1',
    kelasId: 'kelas-1',
    judul: 'Aljabar Dasar',
    deskripsi: 'Pengenalan konsep aljabar dan operasi dasar',
    kuisCount: 3,
    status: 'published'
  },
  {
    id: 'materi-2',
    kelasId: 'kelas-1',
    judul: 'Persamaan Linear',
    deskripsi: 'Memahami dan menyelesaikan persamaan linear',
    kuisCount: 2,
    status: 'published'
  },
  {
    id: 'materi-3',
    kelasId: 'kelas-1',
    judul: 'Fungsi Kuadrat',
    deskripsi: 'Konsep fungsi kuadrat dan grafiknya',
    kuisCount: 1,
    status: 'draft'
  },
  {
    id: 'materi-4',
    kelasId: 'kelas-2',
    judul: 'Gerak Lurus',
    deskripsi: 'Konsep gerak lurus beraturan dan berubah beraturan',
    kuisCount: 2,
    status: 'published'
  }
]

export const mockSoal: Soal[] = [
  {
    id: 'soal-1',
    pertanyaan: 'Berapa hasil dari 2x + 3 = 7?',
    pilihan: ['x = 1', 'x = 2', 'x = 3', 'x = 4'],
    jawabanBenarIndex: 1,
    tag: 'aljabar'
  },
  {
    id: 'soal-2',
    pertanyaan: 'Jika f(x) = x², maka f(3) adalah?',
    pilihan: ['6', '9', '12', '15'],
    jawabanBenarIndex: 1,
    tag: 'fungsi'
  },
  {
    id: 'soal-3',
    pertanyaan: 'Kecepatan rata-rata adalah?',
    pilihan: ['Jarak/Waktu', 'Waktu/Jarak', 'Jarak × Waktu', 'Jarak + Waktu'],
    jawabanBenarIndex: 0,
    tag: 'gerak'
  }
]

export const mockKuis: Kuis[] = [
  {
    id: 'kuis-1',
    materiId: 'materi-1',
    judul: 'Kuis Aljabar Dasar',
    soals: [mockSoal[0], mockSoal[1]],
    terakhirDiubah: '2024-12-15',
    status: 'published'
  },
  {
    id: 'kuis-2',
    materiId: 'materi-2',
    judul: 'Latihan Persamaan Linear',
    soals: [mockSoal[0]],
    terakhirDiubah: '2024-12-10',
    status: 'published'
  },
  {
    id: 'kuis-3',
    materiId: 'materi-4',
    judul: 'Kuis Gerak Lurus',
    soals: [mockSoal[2]],
    terakhirDiubah: '2024-12-18',
    status: 'draft'
  }
]

export const mockAnalisis: Analisis[] = [
  {
    quizId: 'kuis-1',
    ringkasan: 'Siswa menunjukkan pemahaman yang baik pada konsep aljabar dasar. Namun, beberapa siswa masih kesulitan dengan soal yang melibatkan substitusi nilai.',
    perSoal: [
      {
        soalId: 'soal-1',
        benarCount: 18,
        salahCount: 7,
        avgDetik: 45
      },
      {
        soalId: 'soal-2',
        benarCount: 22,
        salahCount: 3,
        avgDetik: 38
      }
    ],
    siswaPerluPerhatian: [
      {
        siswaId: '3',
        alasan: 'Sering salah pada soal substitusi dan membutuhkan waktu lebih lama'
      },
      {
        siswaId: '4',
        alasan: 'Kesulitan memahami konsep variabel dalam aljabar'
      }
    ]
  }
]

// MVP Mock Data for Siswa
export const mockJawabanSiswa: JawabanSiswa[] = [
  {
    soalId: 'soal-1',
    pilihanIndex: 1,
    waktuDetik: 42
  },
  {
    soalId: 'soal-2',
    pilihanIndex: 1,
    waktuDetik: 35
  }
]

export const mockHasilQuizSiswa: HasilQuizSiswa[] = [
  {
    quizId: 'kuis-1',
    siswaId: '1',
    jawaban: mockJawabanSiswa,
    skor: 100,
    tanggal: '2024-12-20'
  },
  {
    quizId: 'kuis-2',
    siswaId: '1',
    jawaban: [mockJawabanSiswa[0]],
    skor: 100,
    tanggal: '2024-12-18'
  }
]

// MVP Mock Data for Orangtua
export const mockAnak: Anak[] = [
  {
    id: 'anak-1',
    nama: 'Siti Rahma',
    siswaId: '1'
  },
  {
    id: 'anak-2',
    nama: 'Adik Siti',
    siswaId: '2'
  }
]

export const mockKuisRingkas: KuisRingkas[] = [
  {
    id: 'kuis-1',
    tanggal: '2024-12-20',
    kelas: 'Matematika 10A',
    materi: 'Aljabar Dasar',
    skor: 100,
    durasiDetik: 420
  },
  {
    id: 'kuis-2',
    tanggal: '2024-12-18',
    kelas: 'Matematika 10A',
    materi: 'Persamaan Linear',
    skor: 85,
    durasiDetik: 380
  },
  {
    id: 'kuis-3',
    tanggal: '2024-12-15',
    kelas: 'Fisika 10A',
    materi: 'Gerak Lurus',
    skor: 92,
    durasiDetik: 450
  }
]

export const mockDetailKuisAnak: DetailKuisAnak[] = [
  {
    quizId: 'kuis-1',
    perSoal: [
      {
        soal: 1,
        pertanyaan: 'Berapa hasil dari 2x + 3 = 7?',
        benar: true,
        waktuDetik: 42,
        rataKelasDetik: 45
      },
      {
        soal: 2,
        pertanyaan: 'Jika f(x) = x², maka f(3) adalah?',
        benar: true,
        waktuDetik: 35,
        rataKelasDetik: 38
      }
    ],
    rekomendasi: [
      'Sangat baik! Lanjutkan dengan materi Persamaan Kuadrat',
      'Pertahankan kecepatan mengerjakan soal'
    ]
  }
]
