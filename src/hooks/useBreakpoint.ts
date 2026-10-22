import { useEffect, useState } from 'react'

export function useBreakpoint() {
  const get = () => ({ w: window.innerWidth, name: window.innerWidth >= 1024 ? 'desktop' : window.innerWidth >= 640 ? 'tablet' : 'mobile' })
  const [bp, setBp] = useState(get)
  useEffect(() => {
    const on = () => setBp(get())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return bp
}
