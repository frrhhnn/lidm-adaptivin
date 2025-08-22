'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Card, Button, Badge } from '@/components/ui'
import { ArrowLeft, Download, RefreshCw, TrendingUp, Clock, Users, AlertTriangle } from 'lucide-react'
import { mockKuis, mockAnalisis, mockSiswa } from '@/app/_mock/data'
import { CorrectIncorrectChart, AverageTimeChart } from '@/components/AnalysisCharts'

export default function AnalisisKuis() {
  const params = useParams()
  const quizId = params.quizId as string
  
  const [loading, setLoading] = useState(true)
  const [analisisData, setAnalisisData] = useState<typeof mockAnalisis[0] | null>(null)

  // Find quiz data
  const kuis = mockKuis.find(k => k.id === quizId)

  useEffect(() => {
    // Simulate API call for analysis
    const loadAnalysis = async () => {
      setLoading(true)
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const existingAnalysis = mockAnalisis.find(a => a.quizId === quizId)
      setAnalisisData(existingAnalysis || null)
      setLoading(false)
    }

    loadAnalysis()
  }, [quizId])

  if (!kuis) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="text-center py-12">
          <h1 className="text-xl font-medium text-gray-900">Kuis tidak ditemukan</h1>
          <Link href="/guru">
            <Button className="mt-4">Kembali ke Dashboard</Button>
          </Link>
        </div>
      </div>
    )
  }

  const handleDownloadReport = () => {
    alert('Fitur download laporan PDF akan segera tersedia')
  }

  const handleRefreshAnalysis = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      alert('Analisis telah diperbarui')
    }, 1500)
  }

  if (loading) {
    return (
      <div className="p-6 max-w-7xl mx-auto space-y-8">
        {/* Header Skeleton */}
        <div className="flex items-center gap-4">
          <div className="w-20 h-8 bg-gray-200 rounded animate-pulse"></div>
          <div className="flex-1">
            <div className="w-48 h-6 bg-gray-200 rounded animate-pulse mb-2"></div>
            <div className="w-32 h-4 bg-gray-200 rounded animate-pulse"></div>
          </div>
        </div>

        {/* Content Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <div className="animate-pulse">
                <div className="h-6 bg-gray-200 rounded mb-2"></div>
                <div className="h-8 bg-gray-200 rounded"></div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center py-8">
          <RefreshCw className="w-8 h-8 text-primary-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Sedang menganalisis hasil kuis dengan AI...</p>
        </div>
      </div>
    )
  }

  if (!analisisData) {
    return (
      <div className="p-6 max-w-7xl mx-auto space-y-8">
        <div className="flex items-center gap-4">
          <Link href="/guru">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">
              Analisis: {kuis.judul}
            </h1>
          </div>
        </div>

        <div className="text-center py-12">
          <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Analisis belum tersedia
          </h3>
          <p className="text-gray-600 mb-6">
            Kuis ini belum memiliki data yang cukup untuk dianalisis
          </p>
          <Button onClick={handleRefreshAnalysis}>
            <RefreshCw className="w-4 h-4" />
            Coba Analisis Ulang
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/guru">
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </Button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
            <span>Analisis AI</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            {kuis.judul}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleRefreshAnalysis}>
            <RefreshCw className="w-4 h-4" />
            Refresh
          </Button>
          <Button onClick={handleDownloadReport}>
            <Download className="w-4 h-4" />
            Unduh Laporan
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Responden</p>
              <p className="text-2xl font-bold text-gray-900">
                {analisisData.perSoal[0]?.benarCount + analisisData.perSoal[0]?.salahCount || 0}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-full">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Rata-rata Skor</p>
              <p className="text-2xl font-bold text-gray-900">
                {Math.round(
                  analisisData.perSoal.reduce((acc, soal) => 
                    acc + (soal.benarCount / (soal.benarCount + soal.salahCount)) * 100, 0
                  ) / analisisData.perSoal.length
                )}%
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-100 rounded-full">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Rata-rata Waktu</p>
              <p className="text-2xl font-bold text-gray-900">
                {Math.round(
                  analisisData.perSoal.reduce((acc, soal) => acc + soal.avgDetik, 0) / analisisData.perSoal.length
                )}s
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-100 rounded-full">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Perlu Perhatian</p>
              <p className="text-2xl font-bold text-gray-900">
                {analisisData.siswaPerluPerhatian.length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* AI Insights */}
      <Card title="Ringkasan Analisis AI">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-blue-100 rounded-full">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h4 className="font-medium text-blue-900 mb-1">Insight AI</h4>
              <p className="text-blue-800 text-sm leading-relaxed">
                {analisisData.ringkasan}
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card title="Distribusi Jawaban Benar vs Salah">
          <CorrectIncorrectChart data={analisisData.perSoal} />
        </Card>

        <Card title="Rata-rata Waktu per Soal">
          <AverageTimeChart data={analisisData.perSoal} />
        </Card>
      </div>

      {/* Students Need Attention */}
      <Card title="Siswa yang Perlu Perhatian">
        {analisisData.siswaPerluPerhatian.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-2">🎉</div>
            <h4 className="text-lg font-medium text-gray-900 mb-2">
              Semua siswa berkinerja baik!
            </h4>
            <p className="text-gray-600">
              Tidak ada siswa yang memerlukan perhatian khusus pada kuis ini
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {analisisData.siswaPerluPerhatian.map((item, index) => {
              const siswa = mockSiswa.find(s => s.id === item.siswaId)
              return (
                <div 
                  key={index}
                  className="flex items-center justify-between p-4 bg-yellow-50 border border-yellow-200 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-yellow-100 rounded-full">
                      <AlertTriangle className="w-5 h-5 text-yellow-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        {siswa?.nama || `Siswa ${item.siswaId}`}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {item.alasan}
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Lihat Detail
                  </Button>
                </div>
              )
            })}
          </div>
        )}
      </Card>
    </div>
  )
}
