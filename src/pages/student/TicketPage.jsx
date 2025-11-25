import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'

const TicketPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [visit, setVisit] = useState(null)

  useEffect(() => {
    if (location.state?.visit) {
      setVisit(location.state.visit)
    } else {
      navigate('/')
    }
  }, [location, navigate])

  const handlePrint = () => {
    window.print()
  }

  const handleDownload = () => {
    const ticketContent = `
      STUDENT VISIT TICKET
      ====================
      Ticket No: ${visit.ticketNo}
      Name: ${visit.studentName}
      Mobile: ${visit.mobile}
      Purpose: ${visit.purpose}
      ${visit.studentId ? `Student ID: ${visit.studentId}` : ''}
      Visit Time: ${visit.visitTime}
      
      Please keep this ticket for reference.
      Thank you for visiting!
    `

    const blob = new Blob([ticketContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `ticket-${visit.ticketNo}.txt`
    link.click()
    URL.revokeObjectURL(url)
  }

  if (!visit) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Loading ticket...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-600 mb-4">
            ✅ Visit Registered Successfully!
          </h1>
          <p className="text-xl text-gray-600">
            Your visit has been registered. Here's your ticket:
          </p>
        </div>

        <Card className="p-8 border-2 border-green-200 print:border-0">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎫</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Visit Ticket</h2>
            <p className="text-gray-600">Keep this ticket for reference</p>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex justify-between items-center py-3 border-b border-gray-200">
              <span className="font-semibold text-gray-700">Ticket Number:</span>
              <span className="font-mono text-lg font-bold text-primary-600">
                {visit.ticketNo}
              </span>
            </div>
            
            <div className="flex justify-between items-center py-3 border-b border-gray-200">
              <span className="font-semibold text-gray-700">Student Name:</span>
              <span className="text-gray-900">{visit.studentName}</span>
            </div>
            
            <div className="flex justify-between items-center py-3 border-b border-gray-200">
              <span className="font-semibold text-gray-700">Mobile:</span>
              <span className="text-gray-900">{visit.mobile}</span>
            </div>
            
            {visit.studentId && (
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="font-semibold text-gray-700">Student ID:</span>
                <span className="text-gray-900">{visit.studentId}</span>
              </div>
            )}
            
            <div className="flex justify-between items-center py-3 border-b border-gray-200">
              <span className="font-semibold text-gray-700">Purpose:</span>
              <span className="text-gray-900">{visit.purpose}</span>
            </div>
            
            <div className="flex justify-between items-center py-3 border-b border-gray-200">
              <span className="font-semibold text-gray-700">Visit Time:</span>
              <span className="text-gray-900">{visit.visitTime}</span>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-yellow-700 text-center">
              📍 Please show this ticket at the reception desk when you arrive.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center print:hidden">
            <Button
              variant="primary"
              onClick={handlePrint}
              className="flex-1"
            >
              Print Ticket
            </Button>
            <Button
              variant="secondary"
              onClick={handleDownload}
              className="flex-1"
            >
              Download as Text
            </Button>
            <Link to="/" className="flex-1">
              <Button variant="secondary" className="w-full">
                New Visit
              </Button>
            </Link>
          </div>
        </Card>

        <div className="text-center mt-8 print:hidden">
          <Link to="/visits" className="text-primary-600 hover:text-primary-700 font-medium">
            ← View All Visits
          </Link>
        </div>
      </div>
    </div>
  )
}

export default TicketPage