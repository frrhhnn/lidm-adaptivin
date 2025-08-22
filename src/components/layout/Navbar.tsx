'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ChevronDown, User, Settings, LogOut, Bell } from 'lucide-react'
import { cn } from '@/lib/utils'
import { UserRole } from '@/types'
import { Badge } from '@/components/ui'

interface NavbarProps {
  currentRole: UserRole
  onRoleChange: (role: UserRole) => void
  notifications?: number
}

const roleLabels = {
  guru: 'Guru',
  siswa: 'Siswa',
  ortu: 'Orang Tua'
}

const roleColors = {
  guru: 'bg-blue-100 text-blue-700',
  siswa: 'bg-green-100 text-green-700',
  ortu: 'bg-purple-100 text-purple-700'
}

export const Navbar: React.FC<NavbarProps> = ({ 
  currentRole, 
  onRoleChange, 
  notifications = 0 
}) => {
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [isRoleMenuOpen, setIsRoleMenuOpen] = useState(false)
  const pathname = usePathname()

  const handleRoleChange = (role: UserRole) => {
    onRoleChange(role)
    setIsRoleMenuOpen(false)
  }

  const toggleUserMenu = () => {
    setIsUserMenuOpen(!isUserMenuOpen)
    setIsRoleMenuOpen(false)
  }

  const toggleRoleMenu = () => {
    setIsRoleMenuOpen(!isRoleMenuOpen)
    setIsUserMenuOpen(false)
  }

  // Close menus when clicking outside
  const handleOutsideClick = () => {
    setIsUserMenuOpen(false)
    setIsRoleMenuOpen(false)
  }

  return (
    <>
      {/* Backdrop for mobile menus */}
      {(isUserMenuOpen || isRoleMenuOpen) && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-25 sm:hidden"
          onClick={handleOutsideClick}
          aria-hidden="true"
        />
      )}

      <nav className="bg-white border-b border-gray-200 shadow-sm relative z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Brand */}
            <div className="flex items-center">
              <Link 
                href="/"
                className="flex items-center gap-3 group"
                aria-label="Adaptivin - Beranda"
              >
                <div className="relative w-16 h-16">
                  <Image
                    src="/logo.svg"
                    alt="Adaptivin"
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-200"
                    priority
                  />
                </div>
                <div className="">
                  <span className="text-xs text-gray-500 -mt-1">
                    Smart Learning Platform
                  </span>
                </div>
              </Link>
            </div>

            {/* Center - Role Switcher */}
            <div className="hidden sm:flex items-center">
              <div className="relative">
                <button
                  onClick={toggleRoleMenu}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium',
                    'focus:outline-none focus:ring-2 focus:ring-primary-500',
                    'transition-colors duration-200',
                    roleColors[currentRole],
                    'hover:opacity-80'
                  )}
                  aria-expanded={isRoleMenuOpen}
                  aria-haspopup="true"
                  aria-label={`Current role: ${roleLabels[currentRole]}. Click to switch role.`}
                >
                  <span>{roleLabels[currentRole]}</span>
                  <ChevronDown 
                    className={cn(
                      'w-4 h-4 transition-transform duration-200',
                      isRoleMenuOpen && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>

                {/* Role Dropdown */}
                {isRoleMenuOpen && (
                  <div className="absolute top-full mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
                    {Object.entries(roleLabels).map(([role, label]) => (
                      <button
                        key={role}
                        onClick={() => handleRoleChange(role as UserRole)}
                        className={cn(
                          'w-full text-left text-gray-600 px-4 py-2 text-sm hover:bg-gray-50',
                          'focus:outline-none focus:bg-gray-50',
                          'transition-colors duration-150',
                          currentRole === role && 'bg-gray-400 text-primary-600 font-medium'
                        )}
                        role="menuitem"
                      > 
                        <div className="flex items-center justify-between">
                          <span>{label}</span>
                          {currentRole === role && (
                            <span className="text-primary-600">✓</span>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right side - Notifications and User Menu */}
            <div className="flex items-center gap-4">
              {/* Notifications */}
              <button
                className={cn(
                  'relative p-2 text-gray-600 hover:text-gray-900 rounded-lg',
                  'focus:outline-none focus:ring-2 focus:ring-primary-500',
                  'transition-colors duration-200'
                )}
                aria-label={`Notifications ${notifications > 0 ? `(${notifications} unread)` : ''}`}
              >
                <Bell className="w-6 h-6" aria-hidden="true" />
                {notifications > 0 && (
                  <Badge 
                    variant="error" 
                    size="sm"
                    className="absolute -top-1 -right-1 min-w-[1.25rem] h-5 flex items-center justify-center p-0 text-xs"
                  >
                    {notifications > 99 ? '99+' : notifications}
                  </Badge>
                )}
              </button>

              {/* User Menu */}
              <div className="relative">
                <button
                  onClick={toggleUserMenu}
                  className={cn(
                    'flex items-center gap-2 p-2 rounded-lg',
                    'focus:outline-none focus:ring-2 focus:ring-primary-500',
                    'hover:bg-gray-50 transition-colors duration-200'
                  )}
                  aria-expanded={isUserMenuOpen}
                  aria-haspopup="true"
                  aria-label="User menu"
                >
                  <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" aria-hidden="true" />
                  </div>
                  <ChevronDown 
                    className={cn(
                      'w-4 h-4 text-gray-600 transition-transform duration-200',
                      isUserMenuOpen && 'rotate-180'
                    )}
                    aria-hidden="true"
                  />
                </button>

                {/* User Dropdown */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 top-full mt-1 w-56 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900">John Doe</p>
                      <p className="text-xs text-gray-600">john.doe@adaptivin.com</p>
                    </div>
                    
                    <button
                      className={cn(
                        'w-full text-left px-4 py-2 text-sm text-gray-700',
                        'hover:bg-gray-50 focus:outline-none focus:bg-gray-50',
                        'transition-colors duration-150 flex items-center gap-2'
                      )}
                      role="menuitem"
                    >
                      <Settings className="w-4 h-4" aria-hidden="true" />
                      Settings
                    </button>
                    
                    <button
                      className={cn(
                        'w-full text-left px-4 py-2 text-sm text-red-600',
                        'hover:bg-red-50 focus:outline-none focus:bg-red-50',
                        'transition-colors duration-150 flex items-center gap-2'
                      )}
                      role="menuitem"
                    >
                      <LogOut className="w-4 h-4" aria-hidden="true" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile Role Switcher */}
              <div className="sm:hidden">
                <button
                  onClick={toggleRoleMenu}
                  className={cn(
                    'flex items-center gap-1 px-2 py-1 rounded text-xs font-medium',
                    roleColors[currentRole]
                  )}
                  aria-label={`Current role: ${roleLabels[currentRole]}`}
                >
                  {roleLabels[currentRole]}
                  <ChevronDown className="w-3 h-3" aria-hidden="true" />
                </button>

                {isRoleMenuOpen && (
                  <div className="absolute right-4 top-full mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
                    {Object.entries(roleLabels).map(([role, label]) => (
                      <button
                        key={role}
                        onClick={() => handleRoleChange(role as UserRole)}
                        className={cn(
                          'w-full text-left px-3 py-2 text-sm hover:bg-gray-50',
                          currentRole === role && 'bg-primary-50 text-primary-600 font-medium'
                        )}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
