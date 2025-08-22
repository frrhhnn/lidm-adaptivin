'use client'

import React from 'react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { cn } from '@/lib/utils'
import { HasilPerSoal } from '@/types'

interface AnalysisChartsProps {
  data: HasilPerSoal[]
  className?: string
}

interface ScoreTrendProps {
  data: { tanggal: string; skor: number }[]
  className?: string
}

interface TimePerQuestionProps {
  data: { soal: number; waktuDetik: number; rataKelasDetik?: number }[]
  className?: string
}

export const CorrectIncorrectChart: React.FC<AnalysisChartsProps> = ({ data, className }) => {
  const chartData = data.map((item, index) => ({
    soal: `Soal ${index + 1}`,
    benar: item.benarCount,
    salah: item.salahCount,
    total: item.benarCount + item.salahCount
  }))

  return (
    <div className={cn('w-full h-80', className)}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="soal" />
          <YAxis />
          <Tooltip 
            formatter={(value, name) => [value, name === 'benar' ? 'Benar' : 'Salah']}
            labelFormatter={(label) => `${label}`}
          />
          <Bar dataKey="benar" fill="#22c55e" name="benar" />
          <Bar dataKey="salah" fill="#ef4444" name="salah" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export const AverageTimeChart: React.FC<AnalysisChartsProps> = ({ data, className }) => {
  const chartData = data.map((item, index) => ({
    soal: `Soal ${index + 1}`,
    waktu: item.avgDetik
  }))

  return (
    <div className={cn('w-full h-80', className)}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="soal" />
          <YAxis />
          <Tooltip 
            formatter={(value) => [`${value} detik`, 'Rata-rata Waktu']}
            labelFormatter={(label) => `${label}`}
          />
          <Line type="monotone" dataKey="waktu" stroke="#2563eb" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export const ScoreTrendChart: React.FC<ScoreTrendProps> = ({ data, className }) => {
  return (
    <div className={cn('w-full h-64', className)}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="tanggal" />
          <YAxis domain={[0, 100]} />
          <Tooltip 
            formatter={(value) => [`${value}`, 'Skor']}
            labelFormatter={(label) => `Tanggal: ${label}`}
          />
          <Line type="monotone" dataKey="skor" stroke="#2563eb" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export const TimePerQuestionMiniBar: React.FC<TimePerQuestionProps> = ({ data, className }) => {
  return (
    <div className={cn('space-y-2', className)}>
      {data.map((item, index) => {
        const isSlower = item.rataKelasDetik && item.waktuDetik > item.rataKelasDetik * 2
        const maxTime = Math.max(...data.map(d => Math.max(d.waktuDetik, d.rataKelasDetik || 0)))
        
        return (
          <div key={index} className="space-y-1">
            <div className="flex justify-between text-sm">
              <span>Soal {item.soal}</span>
              <span className={cn(
                'font-medium',
                isSlower ? 'text-orange-600' : 'text-gray-600'
              )}>
                {item.waktuDetik}s
                {item.rataKelasDetik && (
                  <span className="text-gray-400 ml-1">
                    (avg: {item.rataKelasDetik}s)
                  </span>
                )}
              </span>
            </div>
            <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={cn(
                  'h-full rounded-full transition-all duration-300',
                  isSlower ? 'bg-orange-500' : 'bg-blue-500'
                )}
                style={{ width: `${(item.waktuDetik / maxTime) * 100}%` }}
              />
              {item.rataKelasDetik && (
                <div
                  className="absolute top-0 h-full w-0.5 bg-gray-400"
                  style={{ left: `${(item.rataKelasDetik / maxTime) * 100}%` }}
                />
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export const QuizTimerPreview: React.FC<{ 
  soalCount: number
  currentSoal: number
  timePerSoal: number[]
  className?: string
}> = ({ soalCount, currentSoal, timePerSoal, className }) => {
  return (
    <div className={cn('bg-gray-50 p-4 rounded-lg', className)}>
      <h4 className="text-sm font-medium text-gray-700 mb-3">Preview Waktu per Soal</h4>
      <div className="grid grid-cols-5 gap-2">
        {Array.from({ length: soalCount }, (_, index) => {
          const time = timePerSoal[index] || 0
          const isCurrent = index === currentSoal
          const isCompleted = index < currentSoal
          
          return (
            <div
              key={index}
              className={cn(
                'p-2 rounded text-center text-xs font-medium',
                isCurrent && 'bg-primary-500 text-white ring-2 ring-primary-300',
                isCompleted && 'bg-green-100 text-green-700',
                !isCurrent && !isCompleted && 'bg-gray-200 text-gray-600'
              )}
            >
              <div>Q{index + 1}</div>
              <div className="text-xs mt-1">
                {time > 0 ? `${time}s` : '--'}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
