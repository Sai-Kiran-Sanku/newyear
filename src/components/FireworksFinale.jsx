import { useEffect, useRef } from 'react'

function FireworksFinale({ onBack }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    let width = 0
    let height = 0
    let frameId
    let particles = []
    let lastLaunch = 0

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const launch = (x, y) => {
      const colors = ['#fff2c7', '#ffb3cf', '#c8a4ff', '#ffffff', '#f6a6bd']
      const color = colors[Math.floor(Math.random() * colors.length)]
      for (let i = 0; i < 38; i += 1) {
        const angle = (Math.PI * 2 * i) / 38
        const speed = 1.2 + Math.random() * 2.4
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.012 + Math.random() * 0.012,
          size: 1.2 + Math.random() * 1.5,
          color,
        })
      }
    }

    const animate = (time) => {
      context.clearRect(0, 0, width, height)
      if (time - lastLaunch > 1150) {
        launch(
          60 + Math.random() * Math.max(180, width - 120),
          90 + Math.random() * Math.min(220, height * 0.38),
        )
        lastLaunch = time
      }

      particles = particles.filter((particle) => particle.life > 0)
      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy
        particle.vy += 0.018
        particle.vx *= 0.992
        particle.life -= particle.decay
        context.globalAlpha = Math.max(particle.life, 0)
        context.fillStyle = particle.color
        context.beginPath()
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        context.fill()
      })
      context.globalAlpha = 1
      frameId = window.requestAnimationFrame(animate)
    }

    resize()
    window.addEventListener('resize', resize)
    frameId = window.requestAnimationFrame(animate)
    return () => {
      window.removeEventListener('resize', resize)
      window.cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <section className="finale scene-panel" aria-labelledby="finale-title">
      <canvas ref={canvasRef} className="fireworks-canvas" aria-hidden="true" />
      <div className="finale-stars" aria-hidden="true" />
      <div className="finale-content">
        <p className="finale-kicker">The beginning of our next chapter</p>
        <h1 id="finale-title">
          <span>HAPPY</span>
          <span>NEW YEAR</span>
          <strong>2027</strong>
        </h1>
        <p className="finale-line">New year, new memories, same us. <span>❤️</span></p>
        <div className="finale-video-frame">
          <video
            src="/videos/moving-into-2027.mp4"
            poster="/images/memory-two.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Us moving together into 2027"
          />
          <span>Happy New Year, 2027</span>
        </div>
        <div className="finale-note">
          <span className="note-flower" aria-hidden="true">❦</span>
          <p>
            Motu, no matter where the year takes us,
            I choose every tomorrow with you.
          </p>
          <p className="i-love-you">I love you, Motu. ♥</p>
        </div>
      </div>
      <button className="text-button finale-back" type="button" onClick={onBack}>
        ← Start again
      </button>
    </section>
  )
}

export default FireworksFinale
