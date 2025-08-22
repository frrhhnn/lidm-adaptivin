'use client'

import React, { useState } from 'react'
import { ChevronUp, ChevronDown, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TableProps, TableColumn } from '@/types'

export function Table<T extends Record<string, any>>({ 
  data, 
  columns, 
  loading = false, 
  empty, 
  onSort, 
  className 
}: TableProps<T>) {
  const [sortKey, setSortKey] = useState<keyof T | null>(null)
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')

  const handleSort = (column: TableColumn<T>) => {
    if (!column.sortable || !onSort) return

    const newDirection = sortKey === column.key && sortDirection === 'asc' ? 'desc' : 'asc'
    setSortKey(column.key)
    setSortDirection(newDirection)
    onSort(column.key, newDirection)
  }

  const getSortIcon = (column: TableColumn<T>) => {
    if (!column.sortable) return null
    
    if (sortKey !== column.key) {
      return <div className="w-4 h-4" /> // Placeholder for alignment
    }
    
    return sortDirection === 'asc' ? (
      <ChevronUp className="w-4 h-4" />
    ) : (
      <ChevronDown className="w-4 h-4" />
    )
  }

  const defaultEmpty = (
    <div className="text-center py-12">
      <div className="text-gray-400 text-lg mb-2">📄</div>
      <p className="text-gray-500">No data available</p>
    </div>
  )

  if (loading) {
    return (
      <div className={cn('bg-white border border-gray-200 rounded-lg overflow-hidden', className)}>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary-600" />
          <span className="ml-2 text-gray-600">Loading...</span>
        </div>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className={cn('bg-white border border-gray-200 rounded-lg overflow-hidden', className)}>
        {empty || defaultEmpty}
      </div>
    )
  }

  return (
    <div className={cn('bg-white border border-gray-200 rounded-lg overflow-hidden', className)}>
      <div className="overflow-x-auto">
        <table className="w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={index}
                  className={cn(
                    'px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider',
                    column.sortable && 'cursor-pointer hover:bg-gray-100 select-none',
                    column.width && `w-${column.width}`
                  )}
                  onClick={() => handleSort(column)}
                  onKeyDown={(e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && column.sortable) {
                      e.preventDefault()
                      handleSort(column)
                    }
                  }}
                  tabIndex={column.sortable ? 0 : undefined}
                  role={column.sortable ? 'button' : undefined}
                  aria-sort={
                    sortKey === column.key 
                      ? sortDirection === 'asc' ? 'ascending' : 'descending'
                      : column.sortable ? 'none' : undefined
                  }
                  aria-label={
                    column.sortable 
                      ? `Sort by ${column.label} ${sortKey === column.key 
                          ? sortDirection === 'asc' ? 'descending' : 'ascending'
                          : 'ascending'}`
                      : undefined
                  }
                >
                  <div className="flex items-center gap-1">
                    {column.label}
                    {getSortIcon(column)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((row, rowIndex) => (
              <tr 
                key={rowIndex}
                className="hover:bg-gray-50 transition-colors duration-150"
              >
                {columns.map((column, colIndex) => (
                  <td 
                    key={colIndex}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    {column.render 
                      ? column.render(row[column.key], row)
                      : String(row[column.key] || '-')
                    }
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

Table.displayName = 'Table'
