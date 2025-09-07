import React from 'react'

function getGreeting(hour: number) {
  if (hour >= 5 && hour < 12) return "Good morning Fabio"
  if (hour >= 12 && hour < 18) return "Good afternoon Fabio"
  return "Good night Fabio"
}

export default function GreetingHeader({ hour }: { hour: number }) {
  return (
    <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
      {getGreeting(hour)}
    </h2>
  )
}
