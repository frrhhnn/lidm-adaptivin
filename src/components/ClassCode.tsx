'use client'

import React, { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ClassCodeProps } from '@/types'

export const ClassCode: React.FC<ClassCodeProps> = ({ code, className }) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy code:', err)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleCopy()
    }
  }

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="flex items-center bg-gray-100 rounded-lg px-3 py-2">
        <span className="font-mono text-lg font-bold text-gray-900 select-all">
          {code}
        </span>
      </div>
      <button
        onClick={handleCopy}
        onKeyDown={handleKeyDown}
        className={cn(
          'flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-primary-500',
          copied 
            ? 'bg-green-100 text-green-700 hover:bg-green-200' 
            : 'bg-primary-100 text-primary-700 hover:bg-primary-200'
        )}
        aria-label={copied ? 'Code copied!' : 'Copy class code'}
        title={copied ? 'Code copied!' : 'Copy class code'}
      >
        {copied ? (
          <>
            <Check className="w-4 h-4" aria-hidden="true" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" aria-hidden="true" />
            Copy
          </>
        )}
      </button>
    </div>
  )
}
