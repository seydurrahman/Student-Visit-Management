import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Sidebar = () => {
  const location = useLocation()

  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
  ]

  return (
    <div className="w-64 bg-gray-800 min-h-screen">
      <div className="p-4">
        <h2 className="text-white text-lg font-semibold">Admin Panel</h2>
      </div>
      <nav className="mt-6">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`
              flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white
              ${location.pathname === item.path ? 'bg-gray-900 text-white' : ''}
            `}
          >
            <span className="mr-3">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}

export default Sidebar