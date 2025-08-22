'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Card, Button, Badge, Tabs, Table, Modal, Input } from '@/components/ui'
import { ArrowLeft, Plus, Settings, Trash2, RefreshCw, BookOpen } from 'lucide-react'
import { mockKelas, mockMateri, mockSiswa } from '@/app/_mock/data'
import { ClassCode } from '@/components/ClassCode'

export default function DetailKelas() {
  const params = useParams()
  const kelasId = params.kelasId as string
  
  const [showCreateMateriModal, setShowCreateMateriModal] = useState(false)
  const [showRenameModal, setShowRenameModal] = useState(false)
  const [judulMateri, setJudulMateri] = useState('')
  const [deskripsiMateri, setDeskripsiMateri] = useState('')
  const [namaKelasBaru, setNamaKelasBaru] = useState('')
  const [loading, setLoading] = useState(false)

  // Find kelas data
  const kelas = mockKelas.find(k => k.id === kelasId)
  
  if (!kelas) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="text-center py-12">
          <h1 className="text-xl font-medium text-gray-900">Kelas tidak ditemukan</h1>
          <Link href="/guru/kelas">
            <Button className="mt-4">Kembali ke Daftar Kelas</Button>
          </Link>
        </div>
      </div>
    )
  }

  // Get materi for this kelas
  const materiKelas = mockMateri.filter(m => m.kelasId === kelasId)
  
  // Get siswa for this kelas
  const siswaKelas = kelas.siswa || mockSiswa.slice(0, kelas.siswaCount)

  const handleCreateMateri = async () => {
    if (!judulMateri.trim()) return
    
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    alert(`Materi "${judulMateri}" berhasil dibuat`)
    
    setJudulMateri('')
    setDeskripsiMateri('')
    setShowCreateMateriModal(false)
    setLoading(false)
  }

  const handleRenameKelas = async () => {
    if (!namaKelasBaru.trim()) return
    
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    alert(`Kelas berhasil diubah menjadi "${namaKelasBaru}"`)
    
    setNamaKelasBaru('')
    setShowRenameModal(false)
    setLoading(false)
  }

  const handleRegenerateCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    const newCode = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
    alert(`Kode kelas baru: ${newCode}`)
  }

  // Table columns for siswa
  const siswaColumns = [
    { key: 'nama' as const, label: 'Nama', sortable: true },
    { key: 'email' as const, label: 'Email', sortable: true },
    { key: 'bergabungPada' as const, label: 'Bergabung Pada', sortable: true,
      render: (value: string) => new Date(value).toLocaleDateString('id-ID')
    }
  ]

  const tabsData = [
    {
      id: 'materi',
      label: 'Materi',
      content: (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Daftar Materi</h3>
            <Button onClick={() => setShowCreateMateriModal(true)}>
              <Plus className="w-4 h-4" />
              Tambah Materi
            </Button>
          </div>
          
          {materiKelas.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h4 className="text-lg font-medium text-gray-900 mb-2">
                Belum ada materi
              </h4>
              <p className="text-gray-600 mb-6">
                Mulai dengan menambahkan materi pertama untuk kelas ini
              </p>
              <Button onClick={() => setShowCreateMateriModal(true)}>
                <Plus className="w-4 h-4" />
                Tambah Materi Pertama
              </Button>
            </div>
          ) : (
            <div className="grid gap-4">
              {materiKelas.map((materi) => (
                <Card key={materi.id} className="hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-medium text-lg">{materi.judul}</h4>
                        <Badge variant={materi.status === 'published' ? 'success' : 'warning'}>
                          {materi.status === 'published' ? 'Dipublikasikan' : 'Draft'}
                        </Badge>
                      </div>
                      {materi.deskripsi && (
                        <p className="text-gray-600 text-sm mb-2">{materi.deskripsi}</p>
                      )}
                      <div className="text-sm text-gray-500">
                        {materi.kuisCount} kuis
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link href={`/guru/kelas/${kelasId}/materi/${materi.id}`}>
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
        </div>
      )
    },
    {
      id: 'siswa',
      label: 'Siswa',
      content: (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Daftar Siswa ({siswaKelas.length})</h3>
          </div>
          
          <Table 
            data={siswaKelas}
            columns={siswaColumns}
            empty={
              <div className="text-center py-12">
                <div className="text-6xl mb-4">👥</div>
                <h4 className="text-lg font-medium text-gray-900 mb-2">
                  Belum ada siswa
                </h4>
                <p className="text-gray-600">
                  Bagikan kode kelas untuk mengundang siswa bergabung
                </p>
              </div>
            }
          />
        </div>
      )
    },
    {
      id: 'pengaturan',
      label: 'Pengaturan',
      content: (
        <div className="space-y-6">
          <Card title="Pengaturan Kelas">
            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Nama Kelas</h4>
                <div className="flex items-center gap-3">
                  <span className="text-gray-700">{kelas.nama}</span>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      setNamaKelasBaru(kelas.nama)
                      setShowRenameModal(true)
                    }}
                  >
                    Ubah Nama
                  </Button>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Kode Kelas</h4>
                <div className="flex items-center gap-3">
                  <ClassCode code={kelas.kode} />
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={handleRegenerateCode}
                  >
                    <RefreshCw className="w-4 h-4" />
                    Generate Ulang
                  </Button>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Siswa menggunakan kode ini untuk bergabung ke kelas
                </p>
              </div>
            </div>
          </Card>
          
          <Card title="Zona Bahaya" className="border-red-200">
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-red-900 mb-2">Hapus Kelas</h4>
                <p className="text-sm text-red-700 mb-4">
                  Tindakan ini tidak dapat dibatalkan. Semua materi, kuis, dan data siswa akan hilang.
                </p>
                <Button variant="destructive" size="sm">
                  <Trash2 className="w-4 h-4" />
                  Hapus Kelas
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )
    }
  ]

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/guru/kelas">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">
            {kelas.nama}
          </h1>
          <div className="flex items-center gap-4 mt-2">
            <ClassCode code={kelas.kode} />
            <span className="text-sm text-gray-600">
              {kelas.siswaCount} siswa • {kelas.materiCount} materi
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs tabs={tabsData} defaultTab="materi" />

      {/* Create Materi Modal */}
      <Modal
        isOpen={showCreateMateriModal}
        onClose={() => setShowCreateMateriModal(false)}
        title="Tambah Materi Baru"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label htmlFor="judulMateri" className="block text-sm font-medium text-gray-700 mb-2">
              Judul Materi
            </label>
            <Input
              id="judulMateri"
              value={judulMateri}
              onChange={setJudulMateri}
              placeholder="Contoh: Aljabar Dasar"
              disabled={loading}
            />
          </div>
          
          <div>
            <label htmlFor="deskripsiMateri" className="block text-sm font-medium text-gray-700 mb-2">
              Deskripsi (Opsional)
            </label>
            <textarea
              id="deskripsiMateri"
              value={deskripsiMateri}
              onChange={(e) => setDeskripsiMateri(e.target.value)}
              placeholder="Deskripsi singkat tentang materi ini..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              rows={3}
              disabled={loading}
            />
          </div>
          
          <div className="flex justify-end gap-3 pt-4">
            <Button 
              variant="outline" 
              onClick={() => setShowCreateMateriModal(false)}
              disabled={loading}
            >
              Batal
            </Button>
            <Button 
              onClick={handleCreateMateri}
              disabled={!judulMateri.trim() || loading}
              loading={loading}
            >
              Tambah Materi
            </Button>
          </div>
        </div>
      </Modal>

      {/* Rename Modal */}
      <Modal
        isOpen={showRenameModal}
        onClose={() => setShowRenameModal(false)}
        title="Ubah Nama Kelas"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <label htmlFor="namaKelasBaru" className="block text-sm font-medium text-gray-700 mb-2">
              Nama Kelas Baru
            </label>
            <Input
              id="namaKelasBaru"
              value={namaKelasBaru}
              onChange={setNamaKelasBaru}
              placeholder="Masukkan nama kelas baru"
              disabled={loading}
            />
          </div>
          
          <div className="flex justify-end gap-3 pt-4">
            <Button 
              variant="outline" 
              onClick={() => setShowRenameModal(false)}
              disabled={loading}
            >
              Batal
            </Button>
            <Button 
              onClick={handleRenameKelas}
              disabled={!namaKelasBaru.trim() || loading}
              loading={loading}
            >
              Simpan
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
