import React from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <Card className="p-8 text-center max-w-md w-full">
        <div className="mb-6">
          <span className="text-6xl">🔍</span>
        </div>
        
        <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Page Not Found</h2>
        
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="space-y-3">
          <Link to="/" className="block">
            <Button variant="primary" className="w-full">
              Go to Homepage
            </Button>
          </Link>
          
          <Link to="/visits" className="block">
            <Button variant="secondary" className="w-full">
              View Visits
            </Button>
          </Link>
          
          <Link to="/admin" className="block">
            <Button variant="secondary" className="w-full">
              Admin Login
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}

export default NotFound