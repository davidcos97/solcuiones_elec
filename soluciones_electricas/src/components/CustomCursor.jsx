import React, { useState, useEffect } from 'react'

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [followerPos, setFollowerPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    const followMouse = () => {
      setFollowerPos(prev => ({
        x: prev.x + (position.x - prev.x) * 0.1,
        y: prev.y + (position.y - prev.y) * 0.1
      }))
      requestAnimationFrame(followMouse)
    }
    const animation = requestAnimationFrame(followMouse)
    return () => cancelAnimationFrame(animation)
  }, [position])

  return (
    <>
      <div 
        className="cursor" 
        style={{ left: position.x, top: position.y }}
      ></div>
      <div 
        className="cursor-follower" 
        style={{ left: followerPos.x - 16, top: followerPos.y - 16 }}
      ></div>
    </>
  )
}

export default CustomCursor
