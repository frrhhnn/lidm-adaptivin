'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { ChoiceOptionProps } from '@/types'

const optionLabels = ['A', 'B', 'C', 'D', 'E']

export const ChoiceOption: React.FC<ChoiceOptionProps> = ({
  option,
  index,
  selected = false,
  onSelect,
  disabled = false,
  className
}) => {
  const label = optionLabels[index] || String(index + 1)

  const handleClick = () => {
    if (!disabled) {
      onSelect(index)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
      e.preventDefault()
      onSelect(index)
    }
    
    // Support for A, B, C, D shortcut keys
    const keyPressed = e.key.toUpperCase()
    if (keyPressed === label && !disabled) {
      e.preventDefault()
      onSelect(index)
    }
  }

  return (
    <button
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      disabled={disabled}
      className={cn(
        'w-full p-4 text-left border-2 rounded-lg transition-all duration-200',
        'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        selected
          ? 'border-primary-500 bg-primary-50 text-primary-900'
          : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50',
        className
      )}
      role="radio"
      aria-checked={selected}
      aria-label={`Option ${label}: ${option}`}
      tabIndex={0}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold',
            selected
              ? 'bg-primary-500 text-white'
              : 'bg-gray-200 text-gray-700'
          )}
          aria-hidden="true"
        >
          {label}
        </div>
        <div className="flex-1 text-sm text-gray-900 leading-relaxed">
          {option}
        </div>
      </div>
    </button>
  )
}

export const ChoiceGroup: React.FC<{
  options: string[]
  selectedIndex?: number
  onSelect: (index: number) => void
  disabled?: boolean
  className?: string
}> = ({ options, selectedIndex, onSelect, disabled = false, className }) => {
  return (
    <div 
      className={cn('space-y-3', className)}
      role="radiogroup"
      aria-label="Answer choices"
    >
      {options.map((option, index) => (
        <ChoiceOption
          key={index}
          option={option}
          index={index}
          selected={selectedIndex === index}
          onSelect={onSelect}
          disabled={disabled}
        />
      ))}
      
      {/* Keyboard shortcut hint */}
      <div className="text-xs text-gray-500 mt-4">
        💡 Tip: Gunakan tombol A, B, C, D atau Enter untuk memilih jawaban
      </div>
    </div>
  )
}
