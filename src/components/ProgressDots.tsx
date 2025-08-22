'use client'

import React from 'react'
import { cn } from '@/lib/utils'

interface ProgressDotsProps {
  total: number
  current: number
  onDotClick?: (index: number) => void
  className?: string
}

interface StepperProps {
  steps: { label: string; completed?: boolean }[]
  currentStep: number
  onStepClick?: (index: number) => void
  className?: string
}

export const ProgressDots: React.FC<ProgressDotsProps> = ({
  total,
  current,
  onDotClick,
  className
}) => {
  return (
    <div className={cn('flex items-center justify-center gap-2', className)}>
      {Array.from({ length: total }, (_, index) => {
        const isActive = index === current
        const isCompleted = index < current
        const isClickable = !!onDotClick
        
        return (
          <button
            key={index}
            onClick={() => onDotClick?.(index)}
            disabled={!isClickable}
            className={cn(
              'w-3 h-3 rounded-full transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1',
              isActive && 'w-4 h-4 bg-primary-500 ring-2 ring-primary-200',
              isCompleted && !isActive && 'bg-green-500',
              !isActive && !isCompleted && 'bg-gray-300',
              isClickable && 'hover:scale-110 cursor-pointer',
              !isClickable && 'cursor-default'
            )}
            aria-label={`Question ${index + 1}${isActive ? ' (current)' : ''}${isCompleted ? ' (completed)' : ''}`}
            aria-current={isActive ? 'step' : undefined}
          />
        )
      })}
    </div>
  )
}

export const ProgressStepper: React.FC<StepperProps> = ({
  steps,
  currentStep,
  onStepClick,
  className
}) => {
  return (
    <div className={cn('flex items-center', className)}>
      {steps.map((step, index) => {
        const isActive = index === currentStep
        const isCompleted = step.completed || index < currentStep
        const isClickable = !!onStepClick
        
        return (
          <React.Fragment key={index}>
            <div className="flex flex-col items-center">
              <button
                onClick={() => onStepClick?.(index)}
                disabled={!isClickable}
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
                  'transition-all duration-200',
                  'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-1',
                  isActive && 'bg-primary-500 text-white ring-2 ring-primary-200',
                  isCompleted && !isActive && 'bg-green-500 text-white',
                  !isActive && !isCompleted && 'bg-gray-300 text-gray-600',
                  isClickable && 'hover:scale-105 cursor-pointer',
                  !isClickable && 'cursor-default'
                )}
                aria-label={`Step ${index + 1}: ${step.label}${isActive ? ' (current)' : ''}${isCompleted ? ' (completed)' : ''}`}
                aria-current={isActive ? 'step' : undefined}
              >
                {isCompleted && !isActive ? '✓' : index + 1}
              </button>
              <span className={cn(
                'mt-2 text-xs text-center max-w-20',
                isActive ? 'text-primary-600 font-medium' : 'text-gray-500'
              )}>
                {step.label}
              </span>
            </div>
            
            {/* Connector line */}
            {index < steps.length - 1 && (
              <div className={cn(
                'flex-1 h-0.5 mx-2 min-w-8',
                isCompleted ? 'bg-green-500' : 'bg-gray-300'
              )} />
            )}
          </React.Fragment>
        )
      })}
    </div>
  )
}

export const ProgressBar: React.FC<{
  current: number
  total: number
  showNumbers?: boolean
  className?: string
}> = ({ current, total, showNumbers = true, className }) => {
  const percentage = (current / total) * 100
  
  return (
    <div className={cn('space-y-2', className)}>
      {showNumbers && (
        <div className="flex justify-between text-sm text-gray-600">
          <span>Progress</span>
          <span>{current} of {total}</span>
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-primary-500 h-2 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={current}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-label={`Progress: ${current} of ${total} completed`}
        />
      </div>
    </div>
  )
}
