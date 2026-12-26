import { useEffect, useRef } from 'react'

interface ContourLine {
  baseRatio: number
  amplitudeA: number
  amplitudeB: number
  freqA: number
  freqB: number
  speed: number
  phase: number
  lineWidth: number
  strokeStyle: string
}

interface SpiderAgent {
  lineIndex: number
  x: number
  speed: number
  direction: 1 | -1
  walkPhase: number
}

const LINE_COUNT = 16
const CRIMSON_INDICES = new Set([3, 8, 13])
const MOBILE_CONTOUR_INDICES = [0, 2, 4, 6, 8, 10, 11, 13, 15]

function createContours(): ContourLine[] {
  const contours: ContourLine[] = []

  for (let i = 0; i < LINE_COUNT; i += 1) {
    const t = i / (LINE_COUNT - 1)
    const isCrimson = CRIMSON_INDICES.has(i)
    const isCyanTone = i % 2 === 0
    const alpha = isCyanTone ? 0.08 + (i % 4) * 0.012 : 0.1 + (i % 3) * 0.018

    contours.push({
      baseRatio: -0.08 + t * 1.16,
      amplitudeA: 24 + (i % 5) * 9,
      amplitudeB: 12 + (i % 4) * 5,
      freqA: 0.0022 + (i % 3) * 0.00045,
      freqB: 0.0048 + (i % 4) * 0.0006,
      speed: 0.18 + (i % 5) * 0.035,
      phase: i * 0.85,
      lineWidth: 0.8 + (i % 4) * 0.2,
      strokeStyle: isCrimson
        ? 'rgba(159, 18, 57, 0.11)'
        : isCyanTone
          ? `rgba(56, 189, 248, ${alpha.toFixed(3)})`
          : `rgba(0, 102, 255, ${alpha.toFixed(3)})`,
    })
  }

  return contours
}

function drawVectorSpider(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  walkPhase: number,
) {
  context.save()
  context.translate(x, y)
  context.rotate(angle)

  context.shadowBlur = 0
  context.strokeStyle = 'rgba(159, 18, 57, 0.72)'
  context.lineWidth = 0.95
  context.lineCap = 'round'
  context.lineJoin = 'round'

  const legOffsets = [-2.4, -0.8, 0.8, 2.4]
  const legSpreads = [-0.9, -0.32, 0.32, 0.9]

  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 4; i += 1) {
      const swing = Math.sin(walkPhase + i * 1.65 + (side > 0 ? 0 : Math.PI)) * 0.3
      const baseAngle = side * (Math.PI / 2) + legSpreads[i] * side + swing
      const kneeDist = 4.4
      const footDist = 7.0

      const sx = legOffsets[i]
      const sy = side * 1.1
      const kx = sx + Math.cos(baseAngle) * kneeDist
      const ky = sy + Math.sin(baseAngle) * kneeDist
      const fx = sx + Math.cos(baseAngle + side * 0.22) * footDist
      const fy = sy + Math.sin(baseAngle + side * 0.22) * footDist

      context.beginPath()
      context.moveTo(sx, sy)
      context.lineTo(kx, ky)
      context.lineTo(fx, fy)
      context.stroke()
    }
  }

  context.fillStyle = '#9f1239'
  context.beginPath()
  context.ellipse(-2.9, 0, 3.0, 2.2, 0, 0, Math.PI * 2)
  context.fill()

  context.fillStyle = 'rgba(159, 18, 57, 0.85)'
  context.beginPath()
  context.ellipse(1.3, 0, 1.9, 1.5, 0, 0, Math.PI * 2)
  context.fill()

  context.restore()
}

function createSpiders(viewportWidth: number): SpiderAgent[] {
  if (viewportWidth < 768) {
    return [
      {
        lineIndex: 4,
        x: viewportWidth * 0.22,
        speed: 40,
        direction: 1,
        walkPhase: 0,
      },
      {
        lineIndex: 11,
        x: viewportWidth * 0.76,
        speed: 34,
        direction: -1,
        walkPhase: 2.1,
      },
    ]
  }

  return [
    {
      lineIndex: 2,
      x: viewportWidth * 0.14,
      speed: 42,
      direction: 1,
      walkPhase: 0,
    },
    {
      lineIndex: 5,
      x: viewportWidth * 0.78,
      speed: 35,
      direction: -1,
      walkPhase: 1.4,
    },
    {
      lineIndex: 8,
      x: viewportWidth * 0.44,
      speed: 46,
      direction: 1,
      walkPhase: 2.8,
    },
    {
      lineIndex: 11,
      x: viewportWidth * 0.86,
      speed: 38,
      direction: -1,
      walkPhase: 4.1,
    },
    {
      lineIndex: 14,
      x: viewportWidth * 0.26,
      speed: 33,
      direction: 1,
      walkPhase: 5.3,
    },
  ]
}

export function TopographicBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      return
    }

    const context = canvas.getContext('2d')
    if (!context) {
      return
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const contours = createContours()

    let width = window.innerWidth
    let height = window.innerHeight
    let isMobile = width < 768
    let dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    let animationFrameId = 0

    let targetScrollY = window.scrollY
    let smoothScrollY = window.scrollY

    let targetMouseX = -1000
    let targetMouseY = -1000
    let smoothMouseX = -1000
    let smoothMouseY = -1000
    let mouseStrength = 0
    let targetMouseStrength = 0

    let spiders: SpiderAgent[] = createSpiders(width)
    let wasDesktop = !isMobile

    const getWaveY = (lineIndex: number, x: number, timeSeconds: number) => {
      const line = contours[lineIndex]
      const scrollPhase = smoothScrollY * 0.0014
      const scrollDrift = Math.sin(smoothScrollY * 0.0016 + line.phase) * 18
      const baseY = line.baseRatio * height + scrollDrift

      let y =
        baseY +
        Math.sin(x * line.freqA + timeSeconds * line.speed + line.phase + scrollPhase) *
          line.amplitudeA +
        Math.cos(x * line.freqB - timeSeconds * (line.speed * 0.7) + line.phase * 0.6) *
          line.amplitudeB

      if (!isMobile && mouseStrength > 0.01) {
        const radius = 125
        const maxPush = 22
        const dx = x - smoothMouseX
        const dy = y - smoothMouseY
        const distSq = dx * dx + dy * dy
        const falloff = Math.exp(-distSq / (2 * radius * radius))

        if (falloff > 0.002) {
          const offset = (dy / Math.sqrt(distSq + 1600)) * maxPush * falloff * mouseStrength
          y += offset
        }
      }

      return y
    }

    const drawContours = (timeSeconds: number) => {
      const step = isMobile ? 32 : 16
      const indices = isMobile ? MOBILE_CONTOUR_INDICES : null
      const count = indices ? indices.length : contours.length

      for (let k = 0; k < count; k += 1) {
        const i = indices ? indices[k] : k
        const line = contours[i]

        context.beginPath()
        context.lineWidth = line.lineWidth
        context.strokeStyle = line.strokeStyle

        for (let x = -step; x <= width + step; x += step) {
          const y = getWaveY(i, x, timeSeconds)

          if (x === -step) {
            context.moveTo(x, y)
          } else {
            context.lineTo(x, y)
          }
        }

        context.stroke()
      }
    }

    const updateAndDrawSpiders = (timeSeconds: number, dtSeconds: number) => {
      const trailLength = isMobile ? 120 : 156
      const segments = isMobile ? 14 : 24
      const segmentStep = trailLength / segments

      for (let s = 0; s < spiders.length; s += 1) {
        const spider = spiders[s]
        spider.x += spider.direction * spider.speed * dtSeconds
        spider.walkPhase += dtSeconds * 11

        if (spider.direction === 1 && spider.x > width + 36) {
          spider.x = -36
        } else if (spider.direction === -1 && spider.x < -36) {
          spider.x = width + 36
        }

        const currentY = getWaveY(spider.lineIndex, spider.x, timeSeconds)
        const aheadX = spider.x + spider.direction * 6
        const aheadY = getWaveY(spider.lineIndex, aheadX, timeSeconds)
        const angle = Math.atan2(aheadY - currentY, aheadX - spider.x)

        let prevX = spider.x
        let prevY = currentY

        for (let seg = 1; seg <= segments; seg += 1) {
          const trailX = spider.x - spider.direction * seg * segmentStep
          if (trailX < -36 || trailX > width + 36) {
            break
          }

          const trailY = getWaveY(spider.lineIndex, trailX, timeSeconds)
          const ratio = 1 - seg / segments
          const alpha = ratio * 0.28

          context.beginPath()
          context.lineWidth = 0.75
          context.strokeStyle = `rgba(159, 18, 57, ${alpha.toFixed(3)})`
          context.moveTo(prevX, prevY)
          context.lineTo(trailX, trailY)
          context.stroke()

          prevX = trailX
          prevY = trailY
        }

        drawVectorSpider(context, spider.x, currentY, angle, spider.walkPhase)
      }
    }

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      isMobile = width < 768
      dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`

      context.setTransform(dpr, 0, 0, dpr, 0, 0)

      const isDesktop = !isMobile
      if (isDesktop !== wasDesktop) {
        wasDesktop = isDesktop
        spiders = createSpiders(width)
      }

      if (reducedMotion) {
        context.clearRect(0, 0, width, height)
        drawContours(0)
      }
    }

    const handleScroll = () => {
      targetScrollY = window.scrollY
    }

    const handleMouseMove = (event: MouseEvent) => {
      if (isMobile) {
        return
      }
      targetMouseX = event.clientX
      targetMouseY = event.clientY
      targetMouseStrength = 1
    }

    const handleMouseLeave = () => {
      targetMouseStrength = 0
    }

    resize()

    window.addEventListener('resize', resize, { passive: true })

    if (reducedMotion) {
      context.clearRect(0, 0, width, height)
      drawContours(0)
      return () => {
        window.removeEventListener('resize', resize)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)

    const startTime = performance.now()
    let lastTime = startTime
    let lastRenderTime = startTime

    const animate = (now: number) => {
      if (document.hidden) {
        animationFrameId = 0
        return
      }

      const minInterval = isMobile ? 33 : 0
      if (minInterval > 0 && now - lastRenderTime < minInterval) {
        animationFrameId = requestAnimationFrame(animate)
        return
      }

      const elapsed = (now - startTime) * 0.001
      const dtSeconds = Math.min((now - lastTime) * 0.001, 0.05)
      lastTime = now
      lastRenderTime = now

      smoothScrollY += (targetScrollY - smoothScrollY) * 0.08
      if (!isMobile) {
        smoothMouseX += (targetMouseX - smoothMouseX) * 0.1
        smoothMouseY += (targetMouseY - smoothMouseY) * 0.1
        mouseStrength += (targetMouseStrength - mouseStrength) * 0.08
      }

      context.clearRect(0, 0, width, height)
      drawContours(elapsed)
      updateAndDrawSpiders(elapsed, dtSeconds)

      animationFrameId = requestAnimationFrame(animate)
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId)
          animationFrameId = 0
        }
        return
      }

      lastTime = performance.now()
      lastRenderTime = lastTime
      if (!animationFrameId) {
        animationFrameId = requestAnimationFrame(animate)
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    animationFrameId = requestAnimationFrame(animate)

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  )
}
