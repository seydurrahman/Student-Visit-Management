const VISITS_STORAGE_KEY = 'student_visits'

export const visitService = {
  getAllVisits: () => {
    return JSON.parse(localStorage.getItem(VISITS_STORAGE_KEY) || '[]')
  },

  getVisitById: (id) => {
    const visits = visitService.getAllVisits()
    return visits.find(visit => visit.id === id)
  },

  createVisit: (visitData) => {
    const visits = visitService.getAllVisits()
    const newVisit = {
      id: Date.now().toString(),
      ...visitData,
      createdAt: new Date().toISOString()
    }
    
    visits.unshift(newVisit)
    localStorage.setItem(VISITS_STORAGE_KEY, JSON.stringify(visits))
    return newVisit
  },

  updateVisit: (id, updatedData) => {
    const visits = visitService.getAllVisits()
    const index = visits.findIndex(visit => visit.id === id)
    
    if (index !== -1) {
      visits[index] = { ...visits[index], ...updatedData }
      localStorage.setItem(VISITS_STORAGE_KEY, JSON.stringify(visits))
      return visits[index]
    }
    
    return null
  },

  deleteVisit: (id) => {
    const visits = visitService.getAllVisits()
    const filteredVisits = visits.filter(visit => visit.id !== id)
    localStorage.setItem(VISITS_STORAGE_KEY, JSON.stringify(filteredVisits))
    return true
  },

  getVisitsByDate: (date) => {
    const visits = visitService.getAllVisits()
    if (!date) return visits
    
    const targetDate = new Date(date).toDateString()
    return visits.filter(visit => 
      new Date(visit.visitTime).toDateString() === targetDate
    )
  },

  exportToCSV: (visits) => {
    const headers = ['Name', 'Mobile', 'Purpose', 'Ticket No', 'Visit Time', 'Student ID']
    const csvData = visits.map(visit => [
      visit.studentName,
      visit.mobile,
      visit.purpose,
      visit.ticketNo,
      visit.visitTime,
      visit.studentId || 'N/A'
    ])
    
    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.map(field => `"${field}"`).join(','))
    ].join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `visits-${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }
}