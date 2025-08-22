'use client'

import { Card, Badge, Button, Table } from '@/components/ui'
import { User, TrendingUp, Clock, Award, MessageCircle, FileText, Calendar } from 'lucide-react'
import { mockStudents, mockGrades, mockNotifications } from '@/app/_mock/data'

const childrenStats = [
  {
    title: 'Jumlah Anak',
    value: '1',
    change: 'Siti Rahma - Kelas 10A',
    icon: User,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100'
  },
  {
    title: 'Rata-rata Nilai',
    value: '87.5',
    change: '+5 dari bulan lalu',
    icon: TrendingUp,
    color: 'text-green-600',
    bgColor: 'bg-green-100'
  },
  {
    title: 'Kehadiran',
    value: '95%',
    change: '19/20 hari hadir',
    icon: Clock,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100'
  },
  {
    title: 'Prestasi',
    value: '3',
    change: 'Peringkat kelas: #3',
    icon: Award,
    color: 'text-orange-600',
    bgColor: 'bg-orange-100'
  }
]

const recentActivities = [
  {
    id: '1',
    child: 'Siti Rahma',
    activity: 'Menyelesaikan Kuis Matematika Dasar',
    subject: 'Matematika',
    score: '30/30 (100%)',
    time: '2 jam yang lalu',
    status: 'excellent'
  },
  {
    id: '2',
    child: 'Siti Rahma',
    activity: 'Mengumpulkan Tugas Fisika',
    subject: 'Fisika',
    score: '85/100 (85%)',
    time: '1 hari yang lalu',
    status: 'good'
  },
  {
    id: '3',
    child: 'Siti Rahma',
    activity: 'Hadir dalam Kelas Matematika',
    subject: 'Matematika',
    score: 'Hadir tepat waktu',
    time: '2 hari yang lalu',
    status: 'present'
  }
]

const upcomingEvents = [
  {
    id: '1',
    title: 'Rapat Orang Tua',
    description: 'Pembahasan perkembangan akademik semester ini',
    date: '25 Desember 2024',
    time: '09:00 - 11:00',
    location: 'Ruang Aula Sekolah',
    type: 'meeting'
  },
  {
    id: '2',
    title: 'Ujian Tengah Semester',
    description: 'UTS Matematika dan Fisika',
    date: '2 Januari 2025',
    time: '08:00 - 12:00',
    location: 'Ruang Kelas',
    type: 'exam'
  }
]

const tableColumns = [
  { key: 'activity' as const, label: 'Aktivitas', sortable: false },
  { key: 'subject' as const, label: 'Mata Pelajaran', sortable: true },
  { key: 'score' as const, label: 'Hasil/Status', sortable: false,
    render: (value: string, row: any) => (
      <Badge 
        variant={
          row.status === 'excellent' ? 'success' : 
          row.status === 'good' ? 'info' : 
          row.status === 'present' ? 'default' :
          'warning'
        }
      >
        {value}
      </Badge>
    )
  },
  { key: 'time' as const, label: 'Waktu', sortable: true }
]

export default function OrtuDashboard() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard Orang Tua
          </h1>
          <p className="text-gray-600 mt-1">
            Selamat datang, Ahmad Wijaya
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm">
            <MessageCircle className="w-4 h-4" />
            Hubungi Guru
          </Button>
          <Button size="sm">
            <FileText className="w-4 h-4" />
            Unduh Laporan
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {childrenStats.map((stat) => {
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

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activities */}
        <div className="lg:col-span-2">
          <Card 
            title="Aktivitas Anak Terbaru"
            description="Aktivitas akademik Siti Rahma dalam 7 hari terakhir"
          >
            <Table 
              data={recentActivities}
              columns={tableColumns}
              className="border-0 shadow-none"
            />
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Communication */}
          <Card title="Komunikasi Cepat">
            <div className="space-y-3">
              <Button className="w-full justify-start" variant="outline">
                <MessageCircle className="w-4 h-4" />
                Chat dengan Wali Kelas
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <MessageCircle className="w-4 h-4" />
                Chat dengan Guru Matematika
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <MessageCircle className="w-4 h-4" />
                Chat dengan Guru Fisika
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <Calendar className="w-4 h-4" />
                Jadwalkan Konsultasi
              </Button>
            </div>
          </Card>

          {/* Upcoming Events */}
          <Card title="Acara Mendatang">
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="border-l-4 border-primary-500 pl-4">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-sm">{event.title}</h4>
                    <Badge 
                      variant={event.type === 'meeting' ? 'info' : 'warning'}
                      size="sm"
                    >
                      {event.type === 'meeting' ? 'Rapat' : 'Ujian'}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600 mb-1">{event.description}</p>
                  <div className="text-xs text-gray-500 space-y-1">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {event.date} • {event.time}
                    </div>
                    <div>{event.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Child Performance Summary */}
          <Card title="Ringkasan Prestasi">
            <div className="space-y-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">87.5</div>
                <div className="text-sm text-green-600">Rata-rata Nilai</div>
                <div className="text-xs text-gray-600 mt-1">Sangat Baik</div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="text-lg font-bold text-blue-600">#3</div>
                  <div className="text-xs text-blue-600">Ranking Kelas</div>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg">
                  <div className="text-lg font-bold text-purple-600">95%</div>
                  <div className="text-xs text-purple-600">Kehadiran</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Matematika</span>
                  <span className="font-medium">90</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{width: '90%'}}></div>
                </div>
                
                <div className="flex justify-between text-sm">
                  <span>Fisika</span>
                  <span className="font-medium">85</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{width: '85%'}}></div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
