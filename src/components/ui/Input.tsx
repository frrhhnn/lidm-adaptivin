'use client'

import React, { useState } from 'react'
import { Eye, EyeOff, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { InputProps } from '@/types'

export const Input = React.forwardRef<HTMLInputElement, InputProps & React.InputHTMLAttributes<HTMLInputElement>>(
  ({ 
    label, 
    placeholder, 
    value, 
    onChange, 
    type = 'text', 
    disabled = false, 
    error, 
    required = false, 
    className,
    id,
    ...props 
  }, ref) => {
    const [showPassword, setShowPassword] = useState(false)
    const [isFocused, setIsFocused] = useState(false)
    
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`
    const errorId = `${inputId}-error`
    const isPassword = type === 'password'
    const inputType = isPassword && showPassword ? 'text' : type

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(e.target.value)
    }

    const togglePassword = () => {
      setShowPassword(!showPassword)
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (isPassword && e.key === 'F2') {
        e.preventDefault()
        togglePassword()
      }
    }

    return (
      <div className={cn('space-y-1', className)}>
        {label && (
          <label 
            htmlFor={inputId}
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
          <input
            ref={ref}
            id={inputId}
            type={inputType}
            value={value}
            onChange={handleChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            placeholder={placeholder}
            required={required}
            className={cn(
              'w-full px-3 py-2 border rounded-lg text-sm transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-offset-0',
              'disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed',
              error 
                ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
                : isFocused
                ? 'border-primary-500 focus:border-primary-500 focus:ring-primary-500'
                : 'border-gray-300 hover:border-gray-400',
              isPassword && 'pr-10'
            )}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            {...props}
          />
          
          {isPassword && (
            <button
              type="button"
              onClick={togglePassword}
              disabled={disabled}
              className={cn(
                'absolute inset-y-0 right-0 flex items-center pr-3',
                'text-gray-400 hover:text-gray-600 focus:outline-none focus:text-gray-600',
                'disabled:opacity-50 disabled:cursor-not-allowed'
              )}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              tabIndex={-1}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Eye className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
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
        
        {isPassword && (
          <div className="text-xs text-gray-500">
            Tip: Press F2 to toggle password visibility
          </div>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
