export const ticketService = {
  generateTicketId: () => {
    const date = new Date()
    const dateStr = date.toISOString().split('T')[0].replace(/-/g, '')
    
    // Get last ticket number from localStorage
    const lastTicketNo = parseInt(localStorage.getItem('lastTicketNo') || '0')
    const newTicketNo = lastTicketNo + 1
    
    // Update last ticket number
    localStorage.setItem('lastTicketNo', newTicketNo.toString())
    
    const ticketNo = newTicketNo.toString().padStart(4, '0')
    return `TKT-${dateStr}-${ticketNo}`
  },

  formatVisitTime: (date = new Date()) => {
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
}