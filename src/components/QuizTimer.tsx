'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Clock, Play, Pause, Square } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatTime } from '@/lib/utils'

interface QuizTimerProps {
  totalTime?: number // in seconds
  onTimeUp?: () => void
  onTimeUpdate?: (remainingTime: number) => void
  onStart?: () => void
  onStop?: () => void
  onReset?: () => void
  autoStart?: boolean
  className?: string
}

export const QuizTimer = React.forwardRef<{
  start: () => void
  pause: () => void
  stop: () => void
  resetAndStart: (newTime?: number) => void
  getRemainingTime: () => number
  isRunning: boolean
}, QuizTimerProps>(({
  totalTime = 300, // 5 minutes default
  onTimeUp,
  onTimeUpdate,
  onStart,
  onStop,
  onReset,
  autoStart = false,
  className
}, ref) => {
  const [remainingTime, setRemainingTime] = useState(totalTime)
  const [isRunning, setIsRunning] = useState(autoStart)
  const [isFinished, setIsFinished] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (isRunning && remainingTime > 0) {
      intervalRef.current = setInterval(() => {
        setRemainingTime((prev) => {
          const newTime = prev - 1
          onTimeUpdate?.(newTime)
          
          if (newTime <= 0) {
            setIsRunning(false)
            setIsFinished(true)
            onTimeUp?.()
            return 0
          }
          
          return newTime
        })
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning, remainingTime, onTimeUp, onTimeUpdate])

  const handleStart = () => {
    if (!isFinished && remainingTime > 0) {
      setIsRunning(true)
      onStart?.()
    }
  }

  const handlePause = () => {
    setIsRunning(false)
    onStop?.()
  }

  const handleStop = () => {
    setIsRunning(false)
    setRemainingTime(totalTime)
    setIsFinished(false)
    onReset?.()
  }

  // Method to reset and start new timer (useful for per-question timing)
  const resetAndStart = (newTime?: number) => {
    const timeToUse = newTime || totalTime
    setRemainingTime(timeToUse)
    setIsFinished(false)
    setIsRunning(true)
    onStart?.()
  }

  // Expose methods for external control
  React.useImperativeHandle(ref, () => ({
    start: handleStart,
    pause: handlePause,
    stop: handleStop,
    resetAndStart,
    getRemainingTime: () => remainingTime,
    isRunning
  }), [remainingTime, isRunning])

  // Reset timer when totalTime changes (useful for new questions)
  React.useEffect(() => {
    setRemainingTime(totalTime)
    setIsFinished(false)
    setIsRunning(autoStart)
  }, [totalTime, autoStart])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case ' ':
        e.preventDefault()
        if (isRunning) {
          handlePause()
        } else {
          handleStart()
        }
        break
      case 'r':
      case 'R':
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault()
          handleStop()
        }
        break
    }
  }

  const percentage = ((totalTime - remainingTime) / totalTime) * 100
  const isWarning = remainingTime <= 300 && remainingTime > 60 // Last 5 minutes
  const isCritical = remainingTime <= 60 // Last minute

  return (
    <div 
      className={cn(
        'flex items-center gap-4 p-4 bg-white border rounded-lg shadow-sm',
        isWarning && 'border-yellow-300 bg-yellow-50',
        isCritical && 'border-red-300 bg-red-50',
        className
      )}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="timer"
      aria-label={`Quiz timer: ${formatTime(remainingTime)} remaining`}
      aria-live="polite"
      aria-atomic="true"
    >
      {/* Timer Icon */}
      <div className={cn(
        'flex-shrink-0 p-2 rounded-full',
        isCritical ? 'bg-red-100 text-red-600' :
        isWarning ? 'bg-yellow-100 text-yellow-600' :
        'bg-primary-100 text-primary-600'
      )}>
        <Clock className="w-6 h-6" aria-hidden="true" />
      </div>

      {/* Progress Bar */}
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-medium text-gray-700">
            Time Remaining
          </span>
          <span className={cn(
            'text-lg font-mono font-bold',
            isCritical ? 'text-red-600' :
            isWarning ? 'text-yellow-600' :
            'text-gray-900'
          )}>
            {formatTime(remainingTime)}
          </span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={cn(
              'h-2 rounded-full transition-all duration-1000',
              isCritical ? 'bg-red-500' :
              isWarning ? 'bg-yellow-500' :
              'bg-primary-500'
            )}
            style={{ width: `${percentage}%` }}
            role="progressbar"
            aria-valuenow={percentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Timer progress: ${Math.round(percentage)}% complete`}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2">
        {!isFinished && (
          <>
            {!isRunning ? (
              <button
                onClick={handleStart}
                disabled={remainingTime <= 0}
                className={cn(
                  'p-2 text-green-600 hover:bg-green-50 rounded-full',
                  'focus:outline-none focus:ring-2 focus:ring-green-500',
                  'disabled:opacity-50 disabled:cursor-not-allowed',
                  'transition-colors duration-200'
                )}
                aria-label="Start timer"
                title="Start timer (Space)"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                onClick={handlePause}
                className={cn(
                  'p-2 text-yellow-600 hover:bg-yellow-50 rounded-full',
                  'focus:outline-none focus:ring-2 focus:ring-yellow-500',
                  'transition-colors duration-200'
                )}
                aria-label="Pause timer"
                title="Pause timer (Space)"
              >
                <Pause className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </>
        )}
        
        <button
          onClick={handleStop}
          className={cn(
            'p-2 text-red-600 hover:bg-red-50 rounded-full',
            'focus:outline-none focus:ring-2 focus:ring-red-500',
            'transition-colors duration-200'
          )}
          aria-label="Reset timer"
          title="Reset timer (Ctrl+R)"
        >
          <Square className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Status Messages */}
      <div className="sr-only" aria-live="assertive">
        {isFinished && 'Time is up!'}
        {isCritical && !isFinished && 'Warning: Less than 1 minute remaining!'}
        {isWarning && !isCritical && !isFinished && 'Warning: Less than 5 minutes remaining!'}
      </div>
    </div>
  )
})

QuizTimer.displayName = 'QuizTimer'
