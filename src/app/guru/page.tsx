'use client'

import { Card, Badge, Button, Table, Modal } from '@/components/ui'
import { Users, BookOpen, FileText, TrendingUp, Plus, Eye } from 'lucide-react'
import { mockKelas, mockMateri, mockKuis, mockSiswa } from '@/app/_mock/data'
import { useState } from 'react'
import Link from 'next/link'

const stats = [
  {
    title: 'Total Kelas',
    value: mockKelas.length.toString(),
    change: `${mockKelas.length} kelas aktif`,
    icon: Users,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100'
  },
  {
    title: 'Total Materi',
    value: mockMateri.length.toString(),
    change: `${mockMateri.filter(m => m.status === 'published').length} dipublikasikan`,
    icon: BookOpen,
    color: 'text-green-600',
    bgColor: 'bg-green-100'
  },
  {
    title: 'Total Kuis',
    value: mockKuis.length.toString(),
    change: `${mockKuis.filter(k => k.status === 'published').length} aktif`,
    icon: FileText,
    color: 'text-orange-600',
    bgColor: 'bg-orange-100'
  },
  {
    title: 'Total Siswa',
    value: mockSiswa.length.toString(),
    change: 'Di semua kelas',
    icon: TrendingUp,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100'
  }
]

const generateKodeKelas = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
}

// Recent activities based on mock data
const recentActivities = [
  {
    id: '1',
    kelas: 'Matematika 10A',
    materi: 'Aljabar Dasar',
    tanggal: '2024-12-20',
    status: 'published'
  },
  {
    id: '2',
    kelas: 'Matematika 10B',
    materi: 'Persamaan Linear',
    tanggal: '2024-12-18',
    status: 'draft'
  }
]

const tableColumns = [
  { key: 'kelas' as const, label: 'Kelas', sortable: true },
  { key: 'materi' as const, label: 'Materi', sortable: true },
  { key: 'tanggal' as const, label: 'Tanggal', sortable: true },
  { key: 'status' as const, label: 'Status Analisis', sortable: false, 
    render: (value: string, row: any) => (
      <div className="flex items-center gap-2">
        <Badge 
          variant={value === 'published' ? 'success' : 'warning'}
        >
          {value === 'published' ? 'Tersedia' : 'Belum'}
        </Badge>
        <Button size="sm" variant="outline">
          Analisis AI
        </Button>
      </div>
    )
  }
]

export default function GuruDashboard() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [namaKelas, setNamaKelas] = useState('')
  const [loading, setLoading] = useState(false)

  const handleCreateKelas = async () => {
    if (!namaKelas.trim()) return
    
    setLoading(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const kodeKelas = generateKodeKelas()
    alert(`Kelas "${namaKelas}" berhasil dibuat dengan kode: ${kodeKelas}`)
    
    setNamaKelas('')
    setShowCreateModal(false)
    setLoading(false)
  }
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard Guru
          </h1>
          <p className="text-gray-600 mt-1">
            Selamat datang kembali, Budi Santoso
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/guru/kelas">
            <Button variant="outline" size="sm">
              <Eye className="w-4 h-4" />
              Lihat Kelas
            </Button>
          </Link>
          <Button size="sm" onClick={() => setShowCreateModal(true)}>
            <Plus className="w-4 h-4" />
            Buat Kelas
          </Button>
        </div>
      </div>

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

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activities */}
        <div className="lg:col-span-2">
          <Card 
            title="Kuis Terbaru"
            description="Kuis yang bisa dianalisis dengan AI"
          >
            <Table 
              data={recentActivities}
              columns={tableColumns}
              className="border-0 shadow-none"
            />
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <Card title="Tindakan Cepat">
            <div className="space-y-3">
              <Button 
                className="w-full justify-start" 
                variant="outline"
                onClick={() => setShowCreateModal(true)}
              >
                <Plus className="w-4 h-4" />
                Buat Kelas Baru
              </Button>
              <Link href="/guru/kelas">
                <Button className="w-full justify-start" variant="outline">
                  <Users className="w-4 h-4" />
                  Kelola Kelas
                </Button>
              </Link>
              <Button className="w-full justify-start" variant="outline">
                <FileText className="w-4 h-4" />
                Buat Materi
              </Button>
              <Button className="w-full justify-start" variant="outline">
                <TrendingUp className="w-4 h-4" />
                Lihat Analisis
              </Button>
            </div>
          </Card>

          <Card title="Kelas Terbaru">
            <div className="space-y-4">
              {mockKelas.slice(0, 3).map((kelas) => (
                <div key={kelas.id} className="border-l-4 border-primary-500 pl-4">
                  <h4 className="font-medium text-sm">{kelas.nama}</h4>
                  <p className="text-xs text-gray-600 mt-1">
                    {kelas.siswaCount} siswa • {kelas.materiCount} materi
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge size="sm" variant="info">
                      {kelas.kode}
                    </Badge>
                    <Link href={`/guru/kelas/${kelas.id}`}>
                      <Button size="sm" variant="outline">
                        Kelola
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Create Class Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Buat Kelas Baru"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label htmlFor="namaKelas" className="block text-sm font-medium text-gray-700 mb-2">
              Nama Kelas
            </label>
            <input
              id="namaKelas"
              type="text"
              value={namaKelas}
              onChange={(e) => setNamaKelas(e.target.value)}
              placeholder="Contoh: Matematika 10A"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              disabled={loading}
            />
          </div>
          
          <div className="flex justify-end gap-3 pt-4">
            <Button 
              variant="outline" 
              onClick={() => setShowCreateModal(false)}
              disabled={loading}
            >
              Batal
            </Button>
            <Button 
              onClick={handleCreateKelas}
              disabled={!namaKelas.trim() || loading}
              loading={loading}
            >
              Buat Kelas
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
