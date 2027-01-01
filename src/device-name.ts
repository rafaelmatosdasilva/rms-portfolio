import { useEffect, useState } from 'react'

type Battery = { level: number; charging: boolean; dischargingTime: number }

/** The kind of device the page is open on. It looks at the screen and the pointer, never at the width of the window. */
function deviceName(battery?: Battery) {
  const { width, height } = screen
  const touch = matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform))
  if (touch) return Math.min(width, height) < 600 ? 'mobile' : 'tablet'

  // Only laptops run on a battery. A full one that is plugged in looks the same as none.
  if (battery && (!battery.charging || battery.level < 1 || Number.isFinite(battery.dischargingTime))) return 'laptop'
  // Without that, the sharp and taller screens of laptops tell them from the 16:9 ones of monitors.
  return width < 1680 || (width / height < 1.62 && devicePixelRatio > 1) ? 'laptop' : 'desktop'
}

export function useDeviceName() {
  const [battery, setBattery] = useState<Battery>()

  useEffect(() => {
    let left = false
    const ask = (navigator as { getBattery?: () => Promise<Battery> }).getBattery
    // Safari and Firefox do not have it, and an embedded page may not be allowed to ask.
    ask?.call(navigator).then(found => { if (!left) setBattery(found) }, () => {})
    return () => { left = true }
  }, [])

  return typeof window === 'undefined' ? '' : deviceName(battery)
}
