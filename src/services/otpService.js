const OTP_STORAGE_KEY = 'student_otps'

export const otpService = {
  generateOTP: (mobile) => {
    const otp = Math.floor(100000 + Math.random() * 900000).toString()
    const otps = JSON.parse(localStorage.getItem(OTP_STORAGE_KEY) || '{}')
    
    otps[mobile] = {
      otp,
      timestamp: Date.now(),
      verified: false
    }
    
    localStorage.setItem(OTP_STORAGE_KEY, JSON.stringify(otps))
    
    // Simulate OTP sending
    console.log(`OTP for ${mobile}: ${otp}`) // For demo purposes
    
    return otp
  },

  verifyOTP: (mobile, enteredOTP) => {
    const otps = JSON.parse(localStorage.getItem(OTP_STORAGE_KEY) || '{}')
    const otpData = otps[mobile]
    
    if (!otpData) {
      return { success: false, message: 'OTP not found' }
    }
    
    // OTP expires after 10 minutes
    if (Date.now() - otpData.timestamp > 10 * 60 * 1000) {
      delete otps[mobile]
      localStorage.setItem(OTP_STORAGE_KEY, JSON.stringify(otps))
      return { success: false, message: 'OTP expired' }
    }
    
    if (otpData.otp === enteredOTP) {
      otpData.verified = true
      localStorage.setItem(OTP_STORAGE_KEY, JSON.stringify(otps))
      return { success: true, message: 'OTP verified successfully' }
    }
    
    return { success: false, message: 'Invalid OTP' }
  },

  isOTPVerified: (mobile) => {
    const otps = JSON.parse(localStorage.getItem(OTP_STORAGE_KEY) || '{}')
    return otps[mobile]?.verified || false
  }
}