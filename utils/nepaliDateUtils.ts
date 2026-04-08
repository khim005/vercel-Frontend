// English to Nepali number mapping
export const englishToNepaliNumbers: { [key: string]: string } = {
  '0': '०', '1': '१', '2': '२', '3': '३', '4': '४',
  '5': '५', '6': '६', '7': '७', '8': '८', '9': '९'
}

// Nepali months in Devanagari
export const nepaliMonths = [
  "बैशाख", "जेठ", "असार", "साऊन", "भदौ", "असोज",
  "कार्तिक", "मंसिर", "पुष", "माघ", "फागुन", "चैत्र"
]

// Nepali days of the week
export const nepaliDays = [
  "आइतबार", "सोमबार", "मंगलबार", "बुधबार", "बिहिबार", "शुक्रबार", "शनिबार"
]

// English months for reference
export const englishMonths = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
]

// Convert English numbers to Nepali
export const toNepaliNumber = (num: number | string): string => {
  const str = num.toString()
  return str.split('').map(digit => englishToNepaliNumbers[digit] || digit).join('')
}

// Convert Nepali numbers to English (if needed)
export const toEnglishNumber = (nepaliNum: string): string => {
  const nepaliToEnglish: { [key: string]: string } = {}
  Object.entries(englishToNepaliNumbers).forEach(([eng, nep]) => {
    nepaliToEnglish[nep] = eng
  })
  
  return nepaliNum.split('').map(digit => nepaliToEnglish[digit] || digit).join('')
}

// Get current Nepali date (simplified approximation)
export const getCurrentNepaliDate = (): string => {
  const currentDate = new Date()
  const day = currentDate.getDate()
  const month = currentDate.getMonth()
  const year = currentDate.getFullYear()
  const dayOfWeek = currentDate.getDay()

  // Approximate conversion to Nepali year (AD + 56-57)
  let nepaliYear = year + 56
  
  // Adjust for Nepali New Year (mid-April)
  if (month < 3 || (month === 3 && day < 14)) {
    nepaliYear -= 1
  }

  // Use static mapping for month (simplified)
  const nepaliMonthIndex = (month + 8) % 12
  
  return `${nepaliDays[dayOfWeek]}, ${toNepaliNumber(day)} ${nepaliMonths[nepaliMonthIndex]} ${toNepaliNumber(nepaliYear)}`
}

// Get current time in Nepali format
export const getCurrentNepaliTime = (includeSeconds: boolean = false): string => {
  const now = new Date()
  let hours = now.getHours()
  const minutes = now.getMinutes()
  const seconds = now.getSeconds()
  
  const ampm = hours >= 12 ? "बेलुका" : "बिहान"
  hours = hours % 12
  hours = hours ? hours : 12 // Convert 0 to 12
  
  const nepaliHours = toNepaliNumber(hours)
  const nepaliMinutes = toNepaliNumber(minutes < 10 ? `0${minutes}` : minutes)
  
  if (includeSeconds) {
    const nepaliSeconds = toNepaliNumber(seconds < 10 ? `0${seconds}` : seconds)
    return `${nepaliHours}:${nepaliMinutes}:${nepaliSeconds} ${ampm}`
  }
  
  return `${nepaliHours}:${nepaliMinutes} ${ampm}`
}

// Format a specific date to Nepali
export const formatToNepaliDate = (date: Date): string => {
  const day = date.getDate()
  const month = date.getMonth()
  const year = date.getFullYear()
  const dayOfWeek = date.getDay()
  
  let nepaliYear = year + 56
  if (month < 3 || (month === 3 && day < 14)) {
    nepaliYear -= 1
  }
  
  const nepaliMonthIndex = (month + 8) % 12
  
  return `${nepaliDays[dayOfWeek]}, ${toNepaliNumber(day)} ${nepaliMonths[nepaliMonthIndex]} ${toNepaliNumber(nepaliYear)}`
}