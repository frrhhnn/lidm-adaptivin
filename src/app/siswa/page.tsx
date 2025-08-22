'use client'

import { Card, Badge, Button, Tabs } from '@/components/ui'
import { Clock, BookOpen, Award, TrendingUp, Play, FileText, Calendar, Plus } from 'lucide-react'
import Link from 'next/link'
import { mockKelas, mockKuis, mockMateri, mockHasilQuizSiswa } from '@/app/_mock/data'
import { QuizTimer } from '@/components/QuizTimer'

const stats = [
  {
    title: 'Kelas Diikuti',
    value: mockKelas.length.toString(),
    change: 'Kelas aktif',
    icon: BookOpen,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100'
  },
  {
    title: 'Kuis Tersedia',
    value: mockKuis.filter(k => k.status === 'published').length.toString(),
    change: 'Siap dikerjakan',
    icon: FileText,
    color: 'text-orange-600',
    bgColor: 'bg-orange-100'
  },
  {
    title: 'Nilai Rata-rata',
    value: '92',
    change: 'Dari kuis selesai',
    icon: Award,
    color: 'text-green-600',
    bgColor: 'bg-green-100'
  },
  {
    title: 'Materi Selesai',
    value: Math.floor(mockMateri.length * 0.6).toString(),
    change: `dari ${mockMateri.length} materi`,
    icon: TrendingUp,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100'
  }
]

const upcomingDeadlines = [
  {
    id: '1',
    title: 'Tugas Matematika - Aljabar',
    subject: 'Matematika',
    dueDate: 'Besok, 23:59',
    status: 'pending',
    priority: 'high'
  },
  {
    id: '2',
    title: 'Kuis Fisika - Gerak Lurus',
    subject: 'Fisika',
    dueDate: '3 hari lagi',
    status: 'available',
    priority: 'medium'
  },
  {
    id: '3',
    title: 'Praktikum Fisika - Gerak',
    subject: 'Fisika',
    dueDate: '1 minggu lagi',
    status: 'upcoming',
    priority: 'low'
  }
]

const recentGrades = [
  {
    id: '1',
    subject: 'Matematika',
    assignment: 'Kuis Dasar',
    score: 30,
    maxScore: 30,
    grade: 'A',
    date: '20 Des 2024'
  },
  {
    id: '2',
    subject: 'Matematika',
    assignment: 'Tugas Aljabar',
    score: 85,
    maxScore: 100,
    grade: 'B+',
    date: '19 Des 2024'
  }
]

const tabsData = [
  {
    id: 'overview',
    label: 'Ringkasan',
    content: (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Deadline Terdekat */}
        <Card title="Deadline Terdekat">
          <div className="space-y-4">
            {upcomingDeadlines.map((item) => (
              <div 
                key={item.id}
                className={`p-4 rounded-lg border-l-4 ${
                  item.priority === 'high' ? 'border-red-500 bg-red-50' :
                  item.priority === 'medium' ? 'border-yellow-500 bg-yellow-50' :
                  'border-green-500 bg-green-50'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-sm">{item.title}</h4>
                  <Badge 
                    variant={
                      item.priority === 'high' ? 'error' :
                      item.priority === 'medium' ? 'warning' :
                      'success'
                    }
                    size="sm"
                  >
                    {item.subject}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600 mb-3">{item.dueDate}</p>
                <Button 
                  size="sm" 
                  variant={item.status === 'pending' ? 'primary' : 'outline'}
                  className="w-full"
                >
                  {item.status === 'pending' ? 'Kerjakan Sekarang' : 
                   item.status === 'available' ? 'Mulai Kuis' : 
                   'Lihat Detail'}
                </Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Nilai Terbaru */}
        <Card title="Nilai Terbaru">
          <div className="space-y-4">
            {recentGrades.map((grade) => (
              <div key={grade.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{grade.assignment}</h4>
                  <p className="text-xs text-gray-600">{grade.subject} • {grade.date}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-gray-900">
                    {grade.score}/{grade.maxScore}
                  </div>
                  <Badge 
                    variant={
                      grade.grade.startsWith('A') ? 'success' :
                      grade.grade.startsWith('B') ? 'info' :
                      'warning'
                    }
                    size="sm"
                  >
                    {grade.grade}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    )
  },
  {
    id: 'quizzes',
    label: 'Kuis',
    content: (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockKuis.filter(k => k.status === 'published').map((kuis) => (
          <Card key={kuis.id}>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">{kuis.judul}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  {mockMateri.find(m => m.id === kuis.materiId)?.judul || 'Materi'}
                </p>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  {kuis.soals.length} soal
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  5 menit per soal
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Badge variant="success">
                  Tersedia
                </Badge>
                <span className="text-sm font-medium">{kuis.soals.length * 10} poin</span>
              </div>

              <Link href={`/siswa/quiz/${kuis.id}`}>
                <Button className="w-full">
                  <Play className="w-4 h-4" />
                  Mulai Kuis
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    )
  },
  {
    id: 'assignments',
    label: 'Tugas',
    content: (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockMateri.slice(0, 4).map((materi) => (
          <Card key={materi.id}>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">{materi.judul}</h3>
                <p className="text-sm text-gray-600 mt-1">{materi.deskripsi}</p>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  {materi.kuisCount} kuis
                </div>
                <div className="flex items-center gap-1">
                  <Award className="w-4 h-4" />
                  {Math.floor(Math.random() * 30 + 70)}% progress
                </div>
              </div>

              <Badge 
                variant={materi.status === 'published' ? 'success' : 'warning'}
              >
                {materi.status === 'published' ? 'Tersedia' : 'Coming Soon'}
              </Badge>

              <Link href={`/siswa/kelas/${materi.kelasId}/materi/${materi.id}`}>
                <Button 
                  className="w-full"
                  disabled={materi.status !== 'published'}
                >
                  <BookOpen className="w-4 h-4" />
                  Lihat Materi
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    )
  }
]

export default function SiswaDashboard() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard Siswa
          </h1>
          <p className="text-gray-600 mt-1">
            Selamat datang, Siti Rahma - Kelas 5A
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/siswa/gabung">
            <Button variant="outline" size="sm">
              <Plus className="w-4 h-4" />
              Gabung Kelas
            </Button>
          </Link>
          <Link href="/siswa/kelas">
            <Button size="sm">
              <BookOpen className="w-4 h-4" />
              Lihat Kelas
            </Button>
          </Link>
        </div>
      </div>

      {/* Quiz Timer Demo */}
      <QuizTimer 
        totalTime={1800} // 30 minutes
        onTimeUp={() => alert('Waktu habis!')}
        onTimeUpdate={(time) => console.log('Time remaining:', time)}
        className="max-w-2xl"
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {stat.change}
                  </p>
                </div>
                <div className={`p-3 rounded-full ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Main Tabs */}
      <Card className="p-0">
        <Tabs 
          defaultTab="overview"
          tabs={tabsData}
          className="p-6"
        />
      </Card>
    </div>
  )
}
