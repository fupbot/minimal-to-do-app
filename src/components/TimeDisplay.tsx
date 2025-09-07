import React from 'react'

export default function TimeDisplay({ now }: { now: Date }) {
  return (
    <div className="text-sm text-gray-500 dark:text-gray-400">
      {now.toLocaleDateString()} &middot; {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
    </div>
  )
}
