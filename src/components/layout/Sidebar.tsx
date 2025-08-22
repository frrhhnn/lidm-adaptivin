'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Home, 
  BookOpen, 
  Users, 
  FileText, 
  BarChart3, 
  Settings,
  GraduationCap,
  User,
  Clock,
  Award
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { UserRole } from '@/types'

interface SidebarProps {
  role: UserRole
  isCollapsed?: boolean
}

interface MenuItem {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  badge?: string
}

const menuItems: Record<UserRole, MenuItem[]> = {
  guru: [
    { href: '/guru', label: 'Dashboard', icon: Home },
    { href: '/guru/kelas', label: 'Kelas', icon: Users },
    { href: '/guru/siswa', label: 'Siswa', icon: GraduationCap },
    { href: '/guru/mata-pelajaran', label: 'Mata Pelajaran', icon: BookOpen },
    { href: '/guru/kuis', label: 'Kuis', icon: FileText },
    { href: '/guru/tugas', label: 'Tugas', icon: FileText },
    { href: '/guru/nilai', label: 'Nilai', icon: Award },
    { href: '/guru/laporan', label: 'Laporan', icon: BarChart3 },
    { href: '/guru/pengaturan', label: 'Pengaturan', icon: Settings }
  ],
  siswa: [
    { href: '/siswa', label: 'Dashboard', icon: Home },
    { href: '/siswa/kelas', label: 'Kelas Saya', icon: BookOpen },
    { href: '/siswa/kuis', label: 'Kuis', icon: FileText, badge: '3' },
    { href: '/siswa/tugas', label: 'Tugas', icon: FileText, badge: '2' },
    { href: '/siswa/jadwal', label: 'Jadwal', icon: Clock },
    { href: '/siswa/nilai', label: 'Nilai', icon: Award },
    { href: '/siswa/pengaturan', label: 'Pengaturan', icon: Settings }
  ],
  ortu: [
    { href: '/ortu', label: 'Dashboard', icon: Home },
    { href: '/ortu/anak', label: 'Data Anak', icon: User },
    { href: '/ortu/nilai', label: 'Nilai Anak', icon: Award },
    { href: '/ortu/kehadiran', label: 'Kehadiran', icon: Clock },
    { href: '/ortu/komunikasi', label: 'Komunikasi', icon: Users },
    { href: '/ortu/laporan', label: 'Laporan', icon: BarChart3 },
    { href: '/ortu/pengaturan', label: 'Pengaturan', icon: Settings }
  ]
}

export const Sidebar: React.FC<SidebarProps> = ({ role, isCollapsed = false }) => {
  const pathname = usePathname()
  const items = menuItems[role] || []

  const isActive = (href: string) => {
    if (href === `/${role}`) {
      return pathname === href
    }
    return pathname.startsWith(href)
  }

  return (
    <aside 
      className={cn(
        'bg-white border-r border-gray-200 transition-all duration-300',
        'flex flex-col h-full',
        isCollapsed ? 'w-16' : 'w-64'
      )}
      aria-label="Main navigation"
    >
      {/* Navigation Menu */}
      <nav className="flex-1 px-3 py-4 space-y-1" role="navigation">
        {items.map((item) => {
          const Icon = item.icon
          const active = isActive(item.href)
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'group flex items-center px-3 py-2 text-sm font-medium rounded-lg',
                'transition-all duration-200',
                'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
                active
                  ? 'bg-gray-400 text-primary-600 border-r-2 border-primary-600'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
              )}
              aria-current={active ? 'page' : undefined}
              title={isCollapsed ? item.label : undefined}
            >
              <Icon 
                className={cn(
                  'flex-shrink-0 w-5 h-5',
                  active ? 'text-primary-600' : 'text-gray-400 group-hover:text-gray-500',
                  !isCollapsed && 'mr-3'
                )}
                aria-hidden="true"
              />
              
              {!isCollapsed && (
                <>
                  <span className="flex-1 truncate">{item.label}</span>
                  {item.badge && (
                    <span 
                      className={cn(
                        'ml-2 px-2 py-0.5 text-xs font-medium rounded-full',
                        active 
                          ? 'bg-primary-100 text-primary-600'
                          : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                      )}
                      aria-label={`${item.badge} items`}
                    >
                      {item.badge}
                    </span>
                  )}
                </>
              )}
              
              {/* Tooltip for collapsed state */}
              {isCollapsed && (
                <div className="absolute left-16 bg-gray-900 text-white text-sm rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50">
                  {item.label}
                  {item.badge && (
                    <span className="ml-1 px-1 bg-primary-600 rounded text-xs">
                      {item.badge}
                    </span>
                  )}
                </div>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Footer info */}
      {!isCollapsed && (
        <div className="p-4 border-t border-gray-200">
          <div className="text-xs text-gray-500">
            <p className="font-medium">Adaptivin v1.0</p>
            <p>Smart Learning Platform</p>
          </div>
        </div>
      )}
    </aside>
  )
}
