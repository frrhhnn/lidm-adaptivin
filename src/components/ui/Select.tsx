'use client'

import React, { useState, useRef, useEffect } from 'react'
import { ChevronDown, Check, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SelectProps } from '@/types'

export const Select = React.forwardRef<HTMLButtonElement, SelectProps>(
  ({ 
    label, 
    placeholder = 'Select an option...', 
    value, 
    onChange, 
    options = [], 
    disabled = false, 
    error, 
    required = false, 
    className 
  }, ref) => {
    const [isOpen, setIsOpen] = useState(false)
    const [focusedIndex, setFocusedIndex] = useState(-1)
    const selectRef = useRef<HTMLButtonElement>(null)
    const listRef = useRef<HTMLUListElement>(null)
    
    const selectId = `select-${Math.random().toString(36).substr(2, 9)}`
    const errorId = `${selectId}-error`
    const listboxId = `${selectId}-listbox`
    
    const selectedOption = options.find(option => option.value === value)

    useEffect(() => {
      if (isOpen && focusedIndex >= 0) {
        const listItems = listRef.current?.querySelectorAll('[role="option"]')
        const targetItem = listItems?.[focusedIndex] as HTMLElement
        targetItem?.scrollIntoView({ block: 'nearest' })
      }
    }, [focusedIndex, isOpen])

    const handleToggle = () => {
      if (disabled) return
      setIsOpen(!isOpen)
      setFocusedIndex(-1)
    }

    const handleSelect = (optionValue: string) => {
      onChange?.(optionValue)
      setIsOpen(false)
      setFocusedIndex(-1)
      selectRef.current?.focus()
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (disabled) return

      switch (e.key) {
        case 'Enter':
        case ' ':
          e.preventDefault()
          if (isOpen && focusedIndex >= 0) {
            handleSelect(options[focusedIndex].value)
          } else {
            handleToggle()
          }
          break
        case 'Escape':
          if (isOpen) {
            e.preventDefault()
            setIsOpen(false)
            setFocusedIndex(-1)
            selectRef.current?.focus()
          }
          break
        case 'ArrowDown':
          e.preventDefault()
          if (!isOpen) {
            setIsOpen(true)
            setFocusedIndex(0)
          } else {
            setFocusedIndex(prev => 
              prev < options.length - 1 ? prev + 1 : prev
            )
          }
          break
        case 'ArrowUp':
          e.preventDefault()
          if (!isOpen) {
            setIsOpen(true)
            setFocusedIndex(options.length - 1)
          } else {
            setFocusedIndex(prev => prev > 0 ? prev - 1 : prev)
          }
          break
        case 'Home':
          if (isOpen) {
            e.preventDefault()
            setFocusedIndex(0)
          }
          break
        case 'End':
          if (isOpen) {
            e.preventDefault()
            setFocusedIndex(options.length - 1)
          }
          break
      }
    }

    // Close dropdown when clicking outside
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
          setIsOpen(false)
          setFocusedIndex(-1)
        }
      }

      if (isOpen) {
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
      }
    }, [isOpen])

    return (
      <div className={cn('relative space-y-1', className)}>
        {label && (
          <label 
            htmlFor={selectId}
            className={cn(
              'block text-sm font-medium transition-colors',
              error ? 'text-red-600' : 'text-gray-700',
              required && 'after:content-["*"] after:text-red-500 after:ml-1'
            )}
          >
            {label}
          </label>
        )}
        
        <div className="relative">
          <button
            ref={selectRef}
            id={selectId}
            type="button"
            onClick={handleToggle}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            className={cn(
              'w-full px-3 py-2 text-left border rounded-lg text-sm transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-offset-0',
              'disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed',
              error 
                ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
                : 'border-gray-300 hover:border-gray-400 focus:border-primary-500 focus:ring-primary-500'
            )}
            aria-haspopup="listbox"
            aria-expanded={isOpen}
            aria-labelledby={label ? `${selectId}-label` : undefined}
            aria-describedby={error ? errorId : undefined}
            aria-invalid={!!error}
          >
            <span className={cn(
              'block truncate',
              !selectedOption && 'text-gray-500'
            )}>
              {selectedOption?.label || placeholder}
            </span>
            <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
              <ChevronDown 
                className={cn(
                  'w-4 h-4 text-gray-400 transition-transform duration-200',
                  isOpen && 'rotate-180'
                )} 
                aria-hidden="true" 
              />
            </span>
          </button>

          {isOpen && (
            <ul
              ref={listRef}
              id={listboxId}
              role="listbox"
              aria-labelledby={selectId}
              className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto"
            >
              {options.length === 0 ? (
                <li className="px-3 py-2 text-sm text-gray-500">
                  No options available
                </li>
              ) : (
                options.map((option, index) => (
                  <li
                    key={option.value}
                    role="option"
                    aria-selected={value === option.value}
                    onClick={() => handleSelect(option.value)}
                    className={cn(
                      'relative px-3 py-2 text-sm cursor-pointer select-none transition-colors',
                      'hover:bg-primary-50 hover:text-primary-600',
                      index === focusedIndex && 'bg-primary-50 text-primary-600',
                      value === option.value && 'bg-primary-100 text-primary-700 font-medium'
                    )}
                  >
                    <span className="block truncate">{option.label}</span>
                    {value === option.value && (
                      <span className="absolute inset-y-0 right-0 flex items-center pr-2">
                        <Check className="w-4 h-4" aria-hidden="true" />
                      </span>
                    )}
                  </li>
                ))
              )}
            </ul>
          )}
        </div>
        
        {error && (
          <div 
            id={errorId}
            className="flex items-center gap-1 text-sm text-red-600"
            role="alert"
            aria-live="polite"
          >
            <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            {error}
          </div>
        )}
      </div>
    )
  }
)

Select.displayName = 'Select'
