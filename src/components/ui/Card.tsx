'use client'

import React from 'react'
import { cn } from '@/lib/utils'
import { CardProps } from '@/types'

export const Card = React.forwardRef<HTMLDivElement, CardProps & React.HTMLAttributes<HTMLDivElement>>(
  ({ title, description, children, className, header, footer, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden',
          'transition-shadow duration-200 hover:shadow-md',
          className
        )}
        {...props}
      >
        {(header || title || description) && (
          <div className="px-6 py-4 border-b border-gray-200">
            {header}
            {title && (
              <h3 className="text-lg font-semibold text-gray-900 leading-6">
                {title}
              </h3>
            )}
            {description && (
              <p className="mt-1 text-sm text-gray-600">
                {description}
              </p>
            )}
          </div>
        )}
        
        <div className="px-6 py-4">
          {children}
        </div>
        
        {footer && (
          <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
            {footer}
          </div>
        )}
      </div>
    )
  }
)

Card.displayName = 'Card'
