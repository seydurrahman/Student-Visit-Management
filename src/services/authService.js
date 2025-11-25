const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123'
}

export const authService = {
  login: (username, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
          localStorage.setItem('adminAuth', 'true')
          resolve({ success: true })
        } else {
          reject(new Error('Invalid credentials'))
        }
      }, 1000)
    })
  },

  logout: () => {
    localStorage.removeItem('adminAuth')
  },

  isAuthenticated: () => {
    return localStorage.getItem('adminAuth') === 'true'
  }
}