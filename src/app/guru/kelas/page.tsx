'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, Button, Badge, Modal } from '@/components/ui'
import { Plus, Users, BookOpen, Settings, Copy } from 'lucide-react'
import { mockKelas } from '@/app/_mock/data'
import { ClassCode } from '@/components/ClassCode'

const generateKodeKelas = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
}

export default function DaftarKelas() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [namaKelas, setNamaKelas] = useState('')
  const [loading, setLoading] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const handleCreateKelas = async () => {
    if (!namaKelas.trim()) return
    
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const kodeKelas = generateKodeKelas()
    alert(`Kelas "${namaKelas}" berhasil dibuat dengan kode: ${kodeKelas}`)
    
    setNamaKelas('')
    setShowCreateModal(false)
    setLoading(false)
  }

  const EmptyState = () => (
    <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
      <div className="text-6xl mb-4">📚</div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">
        Belum ada kelas
      </h3>
      <p className="text-gray-600 mb-6 max-w-sm mx-auto">
        Mulai dengan membuat kelas pertama Anda untuk mengatur materi dan siswa
      </p>
      <Button onClick={() => setShowCreateModal(true)}>
        <Plus className="w-4 h-4" />
        Buat Kelas Pertama
      </Button>
    </div>
  )

  if (mockKelas.length === 0) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Kelola Kelas
          </h1>
          <p className="text-gray-600 mt-1">
            Organisir dan kelola semua kelas Anda
          </p>
        </div>
        <EmptyState />
      </div>
    )
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Kelola Kelas
          </h1>
          <p className="text-gray-600 mt-1">
            {mockKelas.length} kelas aktif
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                viewMode === 'grid' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                viewMode === 'list' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              List
            </button>
          </div>
          <Button onClick={() => setShowCreateModal(true)}>
            <Plus className="w-4 h-4" />
            Buat Kelas
          </Button>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockKelas.map((kelas) => (
            <Card key={kelas.id} className="hover:shadow-lg transition-shadow">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg text-gray-900">
                      {kelas.nama}
                    </h3>
                    <ClassCode code={kelas.kode} className="mt-2" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 py-4 border-y border-gray-100">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">Siswa</span>
                    </div>
                    <div className="text-xl font-bold text-gray-900">
                      {kelas.siswaCount}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                      <BookOpen className="w-4 h-4" />
                      <span className="text-sm">Materi</span>
                    </div>
                    <div className="text-xl font-bold text-gray-900">
                      {kelas.materiCount}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link href={`/guru/kelas/${kelas.id}`} className="flex-1">
                    <Button className="w-full" size="sm">
                      Kelola
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          {mockKelas.map((kelas) => (
            <Card key={kelas.id} className="hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">
                      {kelas.nama}
                    </h3>
                    <ClassCode code={kelas.kode} className="mt-1" />
                  </div>
                  
                  <div className="flex items-center gap-6 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{kelas.siswaCount} siswa</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{kelas.materiCount} materi</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Link href={`/guru/kelas/${kelas.id}`}>
                    <Button size="sm">
                      Kelola
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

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
