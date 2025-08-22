'use client'

import React, { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { UserRole } from '@/types'
import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'

interface AppLayoutProps {
  children: React.ReactNode
  initialRole?: UserRole
}

export const AppLayout: React.FC<AppLayoutProps> = ({ 
  children, 
  initialRole = 'siswa' 
}) => {
  const [currentRole, setCurrentRole] = useState<UserRole>(initialRole)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const pathname = usePathname()

  // Detect mobile screen size
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
      if (window.innerWidth >= 768) {
        setIsSidebarOpen(false)
      }
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Close mobile sidebar on route change
  useEffect(() => {
    setIsSidebarOpen(false)
  }, [pathname])

  // Determine current role from pathname
  useEffect(() => {
    const pathSegments = pathname.split('/')
    const roleFromPath = pathSegments[1] as UserRole
    
    if (['guru', 'siswa', 'ortu'].includes(roleFromPath)) {
      setCurrentRole(roleFromPath)
    }
  }, [pathname])

  const handleRoleChange = (newRole: UserRole) => {
    setCurrentRole(newRole)
    // In a real app, you'd navigate to the new role's dashboard
    window.location.href = `/${newRole}`
  }

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  // Skip layout for non-app routes
  const isAppRoute = pathname.startsWith('/guru') || 
                    pathname.startsWith('/siswa') || 
                    pathname.startsWith('/ortu')

  if (!isAppRoute) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar 
        currentRole={currentRole}
        onRoleChange={handleRoleChange}
        notifications={3}
      />

      <div className="flex h-[calc(100vh-4rem)]">
        {/* Mobile Sidebar Backdrop */}
        {isMobile && isSidebarOpen && (
          <div 
            className="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden"
            onClick={() => setIsSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Sidebar */}
        <div className={cn(
          'relative z-50',
          isMobile 
            ? cn(
                'fixed inset-y-0 left-0 w-64 transform transition-transform duration-300 ease-in-out',
                'top-16', // Account for navbar height
                isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
              )
            : 'flex-shrink-0'
        )}>
          <Sidebar 
            role={currentRole} 
            isCollapsed={false}
          />
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Mobile menu button */}
          {isMobile && (
            <div className="md:hidden flex items-center px-4 py-2 bg-white border-b border-gray-200">
              <button
                onClick={toggleSidebar}
                className={cn(
                  'p-2 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100',
                  'focus:outline-none focus:ring-2 focus:ring-primary-500',
                  'transition-colors duration-200'
                )}
                aria-label={isSidebarOpen ? 'Close sidebar' : 'Open sidebar'}
              >
                {isSidebarOpen ? (
                  <X className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <Menu className="w-6 h-6" aria-hidden="true" />
                )}
              </button>
              <span className="ml-2 text-sm font-medium text-gray-700">
                Menu
              </span>
            </div>
          )}

          {/* Page Content */}
          <main 
            className="flex-1 overflow-auto"
            role="main"
            aria-label="Main content"
          >
            <div className="h-full">
              {children}
            </div>
          </main>
        </div>
      </div>

      {/* Skip to main content link for accessibility */}
      <a 
        href="#main-content"
        className={cn(
          'sr-only focus:not-sr-only absolute top-4 left-4 z-50',
          'bg-primary-600 text-white px-4 py-2 rounded-lg',
          'focus:outline-none focus:ring-2 focus:ring-primary-500'
        )}
      >
        Skip to main content
      </a>
    </div>
  )
}
