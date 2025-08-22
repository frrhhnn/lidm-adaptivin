export type UserRole = 'guru' | 'siswa' | 'ortu'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

export interface Student {
  id: string
  name: string
  email: string
  class: string
  parentId?: string
  subjects: string[]
  avatar?: string
}

export interface Teacher {
  id: string
  name: string
  email: string
  subjects: string[]
  classes: string[]
  avatar?: string
}

export interface Parent {
  id: string
  name: string
  email: string
  children: Student[]
  avatar?: string
}

export interface Subject {
  id: string
  name: string
  code: string
  description?: string
  teacherId: string
  color: string
}

export interface Class {
  id: string
  name: string
  grade: number
  students: Student[]
  subjects: Subject[]
}

export interface Quiz {
  id: string
  title: string
  description?: string
  subjectId: string
  teacherId: string
  questions: Question[]
  timeLimit: number // in minutes
  totalPoints: number
  status: 'draft' | 'published' | 'closed'
  createdAt: Date
  dueDate?: Date
}

export interface Question {
  id: string
  text: string
  type: 'multiple_choice' | 'true_false' | 'short_answer'
  options?: string[]
  correctAnswer: string | number
  points: number
  explanation?: string
}

export interface QuizAttempt {
  id: string
  quizId: string
  studentId: string
  answers: Answer[]
  score: number
  startedAt: Date
  submittedAt?: Date
  timeSpent: number // in seconds
}

export interface Answer {
  questionId: string
  answer: string | number
  isCorrect: boolean
  points: number
}

export interface Assignment {
  id: string
  title: string
  description: string
  subjectId: string
  teacherId: string
  classId: string
  dueDate: Date
  totalPoints: number
  status: 'draft' | 'published' | 'closed'
  createdAt: Date
}

export interface Grade {
  id: string
  studentId: string
  assignmentId?: string
  quizId?: string
  score: number
  maxScore: number
  feedback?: string
  gradedAt: Date
  gradedBy: string
}

export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  createdAt: Date
  link?: string
}

// UI Component Props
export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  children: React.ReactNode
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
}

export interface InputProps {
  label?: string
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  type?: 'text' | 'email' | 'password' | 'number' | 'search'
  disabled?: boolean
  error?: string
  required?: boolean
  className?: string
}

export interface SelectProps {
  label?: string
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  options: { value: string; label: string }[]
  disabled?: boolean
  error?: string
  required?: boolean
  className?: string
}

export interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  className?: string
}

export interface CardProps {
  title?: string
  description?: string
  children: React.ReactNode
  className?: string
  header?: React.ReactNode
  footer?: React.ReactNode
}

export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

export interface TabsProps {
  defaultTab?: string
  onTabChange?: (tab: string) => void
  tabs: { id: string; label: string; content: React.ReactNode }[]
  className?: string
}

export interface TableColumn<T> {
  key: keyof T
  label: string
  render?: (value: any, row: T) => React.ReactNode
  sortable?: boolean
  width?: string
}

export interface TableProps<T> {
  data: T[]
  columns: TableColumn<T>[]
  loading?: boolean
  empty?: React.ReactNode
  onSort?: (key: keyof T, direction: 'asc' | 'desc') => void
  className?: string
}

// MVP Types for Guru
export interface Siswa {
  id: string
  nama: string
  email: string
  bergabungPada: string
}

export interface Kelas {
  id: string
  nama: string
  kode: string
  siswaCount: number
  materiCount: number
  siswa?: Siswa[]
}

export interface Materi {
  id: string
  kelasId: string
  judul: string
  deskripsi?: string
  kuisCount: number
  status: 'draft' | 'published'
}

export interface Soal {
  id: string
  pertanyaan: string
  pilihan: string[]
  jawabanBenarIndex: number
  tag?: string
}

export interface Kuis {
  id: string
  materiId: string
  judul: string
  soals: Soal[]
  terakhirDiubah: string
  status: 'draft' | 'published'
}

export interface HasilPerSoal {
  soalId: string
  benarCount: number
  salahCount: number
  avgDetik: number
}

export interface Analisis {
  quizId: string
  ringkasan: string
  perSoal: HasilPerSoal[]
  siswaPerluPerhatian: { siswaId: string; alasan: string }[]
}

// MVP Types for Siswa
export interface JawabanSiswa {
  soalId: string
  pilihanIndex?: number
  waktuDetik: number
}

export interface HasilQuizSiswa {
  quizId: string
  siswaId: string
  jawaban: JawabanSiswa[]
  skor: number
  tanggal: string
}

export interface KelasProgress {
  kelasId: string
  materiDiselesaikan: number
  totalMateri: number
}

// MVP Types for Orangtua
export interface Anak {
  id: string
  nama: string
  siswaId: string
}

export interface KuisRingkas {
  id: string
  tanggal: string
  kelas: string
  materi: string
  skor: number
  durasiDetik: number
}

export interface DetailKuisAnak {
  quizId: string
  perSoal: {
    soal: number
    pertanyaan: string
    benar: boolean
    waktuDetik: number
    rataKelasDetik?: number
  }[]
  rekomendasi?: string[]
}

// Component Props for MVP
export interface QuizTimerProps {
  totalTime?: number
  onTimeUpdate?: (time: number) => void
  onTimeUp?: () => void
  autoStart?: boolean
  onStart?: () => void
  onStop?: () => void
  onReset?: () => void
  className?: string
}

export interface ClassCodeProps {
  code: string
  className?: string
}

export interface ChoiceOptionProps {
  option: string
  index: number
  selected?: boolean
  onSelect: (index: number) => void
  disabled?: boolean
  className?: string
}
