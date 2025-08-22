'use client'

import React, { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { TabsProps } from '@/types'

export const Tabs = React.forwardRef<HTMLDivElement, TabsProps & React.HTMLAttributes<HTMLDivElement>>(
  ({ defaultTab, onTabChange, tabs, className, ...props }, ref) => {
    const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id || '')

    useEffect(() => {
      if (defaultTab && defaultTab !== activeTab) {
        setActiveTab(defaultTab)
      }
    }, [defaultTab, activeTab])

    const handleTabChange = (tabId: string) => {
      setActiveTab(tabId)
      onTabChange?.(tabId)
    }

    const handleKeyDown = (e: React.KeyboardEvent, tabId: string) => {
      const currentIndex = tabs.findIndex(tab => tab.id === activeTab)
      let newIndex = currentIndex

      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault()
          newIndex = currentIndex > 0 ? currentIndex - 1 : tabs.length - 1
          break
        case 'ArrowRight':
          e.preventDefault()
          newIndex = currentIndex < tabs.length - 1 ? currentIndex + 1 : 0
          break
        case 'Home':
          e.preventDefault()
          newIndex = 0
          break
        case 'End':
          e.preventDefault()
          newIndex = tabs.length - 1
          break
        case 'Enter':
        case ' ':
          e.preventDefault()
          handleTabChange(tabId)
          return
        default:
          return
      }

      const newTabId = tabs[newIndex]?.id
      if (newTabId) {
        handleTabChange(newTabId)
        // Focus the new tab
        const newTabElement = document.querySelector(`[data-tab-id="${newTabId}"]`) as HTMLElement
        newTabElement?.focus()
      }
    }

    const activeTabContent = tabs.find(tab => tab.id === activeTab)?.content

    return (
      <div ref={ref} className={cn('w-full', className)} {...props}>
        <div 
          className="border-b border-gray-200"
          role="tablist"
          aria-label="Content tabs"
        >
          <nav className="-mb-px flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                data-tab-id={tab.id}
                onClick={() => handleTabChange(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, tab.id)}
                className={cn(
                  'whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm transition-all duration-200',
                  'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded-t-md',
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                )}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`tabpanel-${tab.id}`}
                id={`tab-${tab.id}`}
                tabIndex={activeTab === tab.id ? 0 : -1}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-4">
          {tabs.map((tab) => (
            <div
              key={tab.id}
              id={`tabpanel-${tab.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${tab.id}`}
              className={cn(
                'focus:outline-none',
                activeTab === tab.id ? 'block' : 'hidden'
              )}
              tabIndex={0}
            >
              {tab.content}
            </div>
          ))}
        </div>
      </div>
    )
  }
)

Tabs.displayName = 'Tabs'
