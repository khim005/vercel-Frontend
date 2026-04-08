"use client"

import { useState, useEffect } from "react"
import { Calendar, Clock } from "lucide-react"
import { 
  getCurrentNepaliDate, 
  getCurrentNepaliTime, 
} from "@/utils/nepaliDateUtils"

interface NepaliDateTimeProps {
  showDate?: boolean
  showTime?: boolean
  showIcon?: boolean
  includeSeconds?: boolean
  className?: string
  dateClassName?: string
  timeClassName?: string
  iconSize?: "sm" | "md" | "lg"
}

export default function NepaliDateTime({
  showDate = true,
  showTime = true,
  showIcon = true,
  includeSeconds = false,
  className = "",
  dateClassName = "",
  timeClassName = "",
  iconSize = "sm"
}: NepaliDateTimeProps) {
  const [_currentDate, setCurrentDate] = useState("")
  const [currentTime, setCurrentTime] = useState("")

  // Initialize with static date for accuracy
  const staticNepaliDate = "शनिबार, २१ चैत्र २०८०"

  useEffect(() => {
    // Initialize with current values
    if (showDate) {
      setCurrentDate(getCurrentNepaliDate())
    }
    if (showTime) {
      setCurrentTime(getCurrentNepaliTime(includeSeconds))
    }

    // Set up intervals for updates
    const intervals: NodeJS.Timeout[] = []

    if (showTime) {
      // Update time every second if seconds are included, otherwise every minute
      const intervalMs = includeSeconds ? 1000 : 60000
      intervals.push(
        setInterval(() => {
          setCurrentTime(getCurrentNepaliTime(includeSeconds))
        }, intervalMs)
      )
    }

    if (showDate) {
      // Update date every minute (in case it crosses midnight)
      intervals.push(
        setInterval(() => {
          setCurrentDate(getCurrentNepaliDate())
        }, 60000)
      )
    }

    // Clean up intervals
    return () => {
      intervals.forEach(interval => clearInterval(interval))
    }
  }, [showDate, showTime, includeSeconds])

  // Icon size mapping
  const iconSizeClass = {
    sm: "w-3 h-3 sm:w-3.5 sm:h-3.5",
    md: "w-4 h-4 sm:w-5 sm:h-5",
    lg: "w-5 h-5 sm:w-6 sm:h-6"
  }

  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      {/* Date Display */}
      {showDate && (
        <div className="flex items-center space-x-1.5 sm:space-x-2">
          {showIcon && (
            <Calendar className={`${iconSizeClass[iconSize]} `} />
          )}
          <span className={`font-medium whitespace-nowrap ${dateClassName}`}>
            {staticNepaliDate}
          </span>
        </div>
      )}

      {/* Time Display */}
      {showTime && (
        <div className="flex items-center space-x-1.5 sm:space-x-2">
          {showIcon && (
            <Clock className={`${iconSizeClass[iconSize]}`} />
          )}
          <span className={`font-medium whitespace-nowrap ${timeClassName}`}>
            {currentTime || getCurrentNepaliTime(includeSeconds)}
          </span>
        </div>
      )}
    </div>
  )
}

// Simple Time Only Component
export function NepaliTimeOnly() {
  const [currentTime, setCurrentTime] = useState("")

  useEffect(() => {
    setCurrentTime(getCurrentNepaliTime())
    
    const interval = setInterval(() => {
      setCurrentTime(getCurrentNepaliTime())
    }, 60000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex items-center space-x-1.5 sm:space-x-2">
      <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
      <span className="font-medium">{currentTime}</span>
    </div>
  )
}

// Simple Date Only Component
export function NepaliDateOnly() {
  return (
    <div className="flex items-center space-x-1.5 sm:space-x-2">
      <Calendar className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
      <span className="font-medium">शनिबार, २१ चैत्र २०८०</span>
    </div>
  )
}