"use client"

import { useState, useEffect } from "react"
import { Calendar, Clock } from "lucide-react"
import { getCurrentNepaliTime, toNepaliNumber } from "@/utils/nepaliDateUtils"

interface NepaliDateTimeCompactProps {
  showTemperature?: boolean
  temperature?: number
}

export default function NepaliDateTimeCompact({
  showTemperature = true,
  temperature = 16
}: NepaliDateTimeCompactProps) {
  const [currentTime, setCurrentTime] = useState("")

  // Static Nepali date
  const nepaliDate = "२१ चैत्र २०८०"
  const nepaliDay = "शनिबार"
  const fahrenheit = Math.round((temperature * 9/5) + 32)

  useEffect(() => {
    setCurrentTime(getCurrentNepaliTime())
    
    const interval = setInterval(() => {
      setCurrentTime(getCurrentNepaliTime())
    }, 60000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex items-center space-x-3 sm:space-x-4 text-xs sm:text-sm">
      {/* Date and Time combined */}
      <div className="flex items-center space-x-2 bg-black/10 px-2 py-1 rounded">
        <Calendar className="w-3 h-3" />
        <span className="hidden sm:inline">{nepaliDay},</span>
        <span>{nepaliDate}</span>
        <Clock className="w-3 h-3 ml-2" />
        <span>{currentTime}</span>
      </div>

      {/* Temperature */}
      {showTemperature && (
        <div className="flex items-center space-x-1 bg-black/10 px-2 py-1 rounded">
          <span>🌡️</span>
          <span>{toNepaliNumber(temperature)}°C/{toNepaliNumber(fahrenheit)}°F</span>
        </div>
      )}
    </div>
  )
}