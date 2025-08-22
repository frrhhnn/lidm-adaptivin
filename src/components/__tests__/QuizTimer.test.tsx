import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, act } from '@testing-library/react'
import '@testing-library/jest-dom'
import { QuizTimer } from '../QuizTimer'

// Mock timers
beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
})

describe('QuizTimer Component', () => {
  it('renders with correct initial state', () => {
    render(<QuizTimer totalTime={1800} />)
    
    // Should display 30:00 (1800 seconds = 30 minutes)
    expect(screen.getByText('30:00')).toBeInTheDocument()
    expect(screen.getByText('Time Remaining')).toBeInTheDocument()
    expect(screen.getByRole('timer')).toBeInTheDocument()
  })

  it('starts timer manually when autoStart is false', () => {
    const onTimeUpdate = vi.fn()
    render(<QuizTimer totalTime={60} onTimeUpdate={onTimeUpdate} />)
    
    const startButton = screen.getByLabelText('Start timer')
    fireEvent.click(startButton)
    
    act(() => {
      vi.advanceTimersByTime(1000) // Advance 1 second
    })
    
    expect(onTimeUpdate).toHaveBeenCalledWith(59)
  })

  it('auto-starts timer when autoStart is true', () => {
    const onTimeUpdate = vi.fn()
    render(<QuizTimer totalTime={60} autoStart onTimeUpdate={onTimeUpdate} />)
    
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    
    expect(onTimeUpdate).toHaveBeenCalledWith(59)
  })

  it('pauses and resumes timer correctly', () => {
    const onTimeUpdate = vi.fn()
    render(<QuizTimer totalTime={60} autoStart onTimeUpdate={onTimeUpdate} />)
    
    // Timer should be running
    act(() => {
      vi.advanceTimersByTime(2000) // 2 seconds
    })
    expect(onTimeUpdate).toHaveBeenLastCalledWith(58)
    
    // Pause timer
    const pauseButton = screen.getByLabelText('Pause timer')
    fireEvent.click(pauseButton)
    
    // Advance time, but timer should be paused
    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(onTimeUpdate).toHaveBeenLastCalledWith(58) // Should not change
    
    // Resume timer
    const startButton = screen.getByLabelText('Start timer')
    fireEvent.click(startButton)
    
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(onTimeUpdate).toHaveBeenLastCalledWith(57)
  })

  it('calls onTimeUp when timer reaches zero', () => {
    const onTimeUp = vi.fn()
    render(<QuizTimer totalTime={2} autoStart onTimeUp={onTimeUp} />)
    
    act(() => {
      vi.advanceTimersByTime(2000) // Advance to exactly when timer should finish
    })
    
    expect(onTimeUp).toHaveBeenCalledTimes(1)
    expect(screen.getByText('00:00')).toBeInTheDocument()
  })

  it('stops timer correctly', () => {
    const onTimeUpdate = vi.fn()
    render(<QuizTimer totalTime={60} autoStart onTimeUpdate={onTimeUpdate} />)
    
    // Let timer run for a bit
    act(() => {
      vi.advanceTimersByTime(5000)
    })
    expect(onTimeUpdate).toHaveBeenLastCalledWith(55)
    
    // Stop/reset timer
    const stopButton = screen.getByLabelText('Reset timer')
    fireEvent.click(stopButton)
    
    // Timer should reset to initial time
    expect(screen.getByText('01:00')).toBeInTheDocument()
  })

  it('handles keyboard shortcuts', () => {
    const onTimeUpdate = vi.fn()
    render(<QuizTimer totalTime={60} onTimeUpdate={onTimeUpdate} />)
    
    const timer = screen.getByRole('timer')
    
    // Space bar should start/pause timer
    fireEvent.keyDown(timer, { key: ' ' })
    
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(onTimeUpdate).toHaveBeenCalledWith(59)
    
    // Space bar again should pause
    fireEvent.keyDown(timer, { key: ' ' })
    
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(onTimeUpdate).toHaveBeenLastCalledWith(59) // Should not change
    
    // Ctrl+R should reset
    fireEvent.keyDown(timer, { key: 'r', ctrlKey: true })
    expect(screen.getByText('01:00')).toBeInTheDocument()
  })

  it('shows warning states correctly', () => {
    const { rerender } = render(<QuizTimer totalTime={300} autoStart />)
    
    // Should show warning for last 5 minutes (300 seconds)
    expect(screen.getByRole('timer')).toHaveClass('border-yellow-300')
    
    // Advance to critical time (60 seconds remaining)
    act(() => {
      vi.advanceTimersByTime(240000) // 240 seconds
    })
    
    rerender(<QuizTimer totalTime={300} autoStart />)
    
    // Should show critical state for last minute
    expect(screen.getByRole('timer')).toHaveClass('border-red-300')
  })

  it('updates progress bar correctly', () => {
    render(<QuizTimer totalTime={100} autoStart />)
    
    const progressBar = screen.getByRole('progressbar')
    expect(progressBar).toHaveAttribute('aria-valuenow', '0')
    
    act(() => {
      vi.advanceTimersByTime(50000) // 50 seconds
    })
    
    // Progress should be 50%
    expect(progressBar).toHaveAttribute('aria-valuenow', '50')
  })

  it('has proper accessibility attributes', () => {
    render(<QuizTimer totalTime={1800} />)
    
    const timer = screen.getByRole('timer')
    expect(timer).toHaveAttribute('aria-label', expect.stringContaining('Quiz timer'))
    expect(timer).toHaveAttribute('aria-live', 'polite')
    expect(timer).toHaveAttribute('aria-atomic', 'true')
    expect(timer).toHaveAttribute('tabIndex', '0')
    
    const progressBar = screen.getByRole('progressbar')
    expect(progressBar).toHaveAttribute('aria-valuemin', '0')
    expect(progressBar).toHaveAttribute('aria-valuemax', '100')
  })

  it('formats time correctly', () => {
    const { rerender } = render(<QuizTimer totalTime={3661} />) // 1 hour, 1 minute, 1 second
    
    // Should display as 61:01 (minutes:seconds format)
    expect(screen.getByText('61:01')).toBeInTheDocument()
    
    rerender(<QuizTimer totalTime={59} />)
    expect(screen.getByText('00:59')).toBeInTheDocument()
    
    rerender(<QuizTimer totalTime={0} />)
    expect(screen.getByText('00:00')).toBeInTheDocument()
  })
})
