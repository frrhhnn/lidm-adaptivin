'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Card, Button, Badge, Modal, Input } from '@/components/ui'
import { ArrowLeft, Plus, Settings, Play, BarChart3, Clock, FileText } from 'lucide-react'
import { mockMateri, mockKuis, mockKelas } from '@/app/_mock/data'

export default function DetailMateri() {
  const params = useParams()
  const kelasId = params.kelasId as string
  const materiId = params.materiId as string
  
  const [showCreateKuisModal, setShowCreateKuisModal] = useState(false)
  const [judulKuis, setJudulKuis] = useState('')
  const [loading, setLoading] = useState(false)

  // Find data
  const kelas = mockKelas.find(k => k.id === kelasId)
  const materi = mockMateri.find(m => m.id === materiId)
  const kuisMateri = mockKuis.filter(k => k.materiId === materiId)
  
  if (!kelas || !materi) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="text-center py-12">
          <h1 className="text-xl font-medium text-gray-900">Materi tidak ditemukan</h1>
          <Link href={`/guru/kelas/${kelasId}`}>
            <Button className="mt-4">Kembali ke Detail Kelas</Button>
          </Link>
        </div>
      </div>
    )
  }

  const handleCreateKuis = async () => {
    if (!judulKuis.trim()) return
    
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    alert(`Kuis "${judulKuis}" berhasil dibuat`)
    
    setJudulKuis('')
    setShowCreateKuisModal(false)
    setLoading(false)
  }

  const handleAnalisisAI = async (kuisId: string) => {
    alert('Memulai analisis AI...')
    // Redirect to analysis page
    window.location.href = `/guru/analisis/${kuisId}`
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href={`/guru/kelas/${kelasId}`}>
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </Button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
            <span>{kelas.nama}</span>
            <span>•</span>
            <span>Materi</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            {materi.judul}
          </h1>
          {materi.deskripsi && (
            <p className="text-gray-600 mt-2">{materi.deskripsi}</p>
          )}
        </div>
        <Badge variant={materi.status === 'published' ? 'success' : 'warning'}>
          {materi.status === 'published' ? 'Dipublikasikan' : 'Draft'}
        </Badge>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Kuis</p>
              <p className="text-2xl font-bold text-gray-900">{kuisMateri.length}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-full">
              <Play className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Kuis Aktif</p>
              <p className="text-2xl font-bold text-gray-900">
                {kuisMateri.filter(k => k.status === 'published').length}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 rounded-full">
              <BarChart3 className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Soal</p>
              <p className="text-2xl font-bold text-gray-900">
                {kuisMateri.reduce((total, kuis) => total + kuis.soals.length, 0)}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Kuis List */}
      <Card>
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Daftar Kuis</h2>
            <p className="text-sm text-gray-600 mt-1">
              Kelola kuis untuk materi {materi.judul}
            </p>
          </div>
          <Button onClick={() => setShowCreateKuisModal(true)}>
            <Plus className="w-4 h-4" />
            Buat Kuis
          </Button>
        </div>

        {kuisMateri.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Belum ada kuis
            </h3>
            <p className="text-gray-600 mb-6">
              Buat kuis pertama untuk materi ini
            </p>
            <Button onClick={() => setShowCreateKuisModal(true)}>
              <Plus className="w-4 h-4" />
              Buat Kuis Pertama
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {kuisMateri.map((kuis) => (
              <div 
                key={kuis.id}
                className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-medium text-lg">{kuis.judul}</h3>
                      <Badge variant={kuis.status === 'published' ? 'success' : 'warning'}>
                        {kuis.status === 'published' ? 'Aktif' : 'Draft'}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-6 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <FileText className="w-4 h-4" />
                        <span>{kuis.soals.length} soal</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>Terakhir diubah: {new Date(kuis.terakhirDiubah).toLocaleDateString('id-ID')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleAnalisisAI(kuis.id)}
                    >
                      <BarChart3 className="w-4 h-4" />
                      Analisis AI
                    </Button>
                    <Button size="sm">
                      <Settings className="w-4 h-4" />
                      Kelola
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Create Kuis Modal */}
      <Modal
        isOpen={showCreateKuisModal}
        onClose={() => setShowCreateKuisModal(false)}
        title="Buat Kuis Baru"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label htmlFor="judulKuis" className="block text-sm font-medium text-gray-700 mb-2">
              Judul Kuis
            </label>
            <Input
              id="judulKuis"
              value={judulKuis}
              onChange={(value) => setJudulKuis(typeof value === 'string' ? value : value.target.value)}
              placeholder="Contoh: Kuis Aljabar Dasar"
              disabled={loading}
            />
          </div>
          
          <div className="flex justify-end gap-3 pt-4">
            <Button 
              variant="outline" 
              onClick={() => setShowCreateKuisModal(false)}
              disabled={loading}
            >
              Batal
            </Button>
            <Button 
              onClick={handleCreateKuis}
              disabled={!judulKuis.trim() || loading}
              loading={loading}
            >
              Buat Kuis
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
