'use client'

import { useState } from 'react'

interface AvatarProps {
  name: string
  size?: number
  className?: string
}

const AVATAR_COLORS: Record<string, string> = {
  owner: 'b6e3f4',
  chief: 'c0aede',
  social: 'ffd5dc',
  community: 'd1f4d1',
  analyst: 'ffd5b8',
}

// Map member names to their local image paths (checks jpg and png)
const LOCAL_IMAGES: Record<string, string[]> = {
  owner: ['/owner.jpg', '/owner.png'],
  chief: ['/chief.jpg', '/chief.png'],
  social: ['/social.jpg', '/social.png'],
  community: ['/community.jpg', '/community.png'],
  analyst: ['/analyst.jpg', '/analyst.png'],
}

export default function Avatar({ name, size = 24, className = '' }: AvatarProps) {
  const key = name.toLowerCase()
  const bg = AVATAR_COLORS[key] || 'b6e3f4'
  const localCandidates = LOCAL_IMAGES[key] || []
  const [localIdx, setLocalIdx] = useState(0)
  const [useFallback, setUseFallback] = useState(false)

  const dicebearUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}&backgroundColor=${bg}`

  const handleError = () => {
    if (!useFallback && localIdx < localCandidates.length - 1) {
      setLocalIdx(localIdx + 1)
    } else {
      setUseFallback(true)
    }
  }

  const src = useFallback
    ? dicebearUrl
    : localCandidates.length > 0
    ? localCandidates[localIdx]
    : dicebearUrl

  return (
    <img
      src={src}
      alt={name}
      width={size}
      height={size}
      onError={handleError}
      className={`rounded-full bg-[#2a2a2a] object-cover ${className}`}
      title={name}
    />
  )
}
