import React from 'react'

const Loader = ({ size = 'medium', className = '' }) => {
  const sizes = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12'
  }

  return (
    <div className={`flex justify-center items-center ${className}`}>
      <div
        className={`
          animate-spin rounded-full border-b-2 border-primary-600
          ${sizes[size]}
        `.trim()}
      ></div>
    </div>
  )
}

export default Loader