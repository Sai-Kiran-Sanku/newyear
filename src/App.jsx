import { useEffect, useRef, useState } from 'react'
import './App.css'
import OpeningEnvelope from './components/OpeningEnvelope'
import MemoryReveal from './components/MemoryReveal'
import LoveLetter from './components/LoveLetter'
import NewYearWishes from './components/NewYearWishes'
import FireworksFinale from './components/FireworksFinale'
import BackgroundMusic from './components/BackgroundMusic'

const scenes = ['opening', 'memory', 'letter', 'wishes', 'finale']

function App() {
  const [sceneIndex, setSceneIndex] = useState(0)
  const [direction, setDirection] = useState('forward')
  const [loveParticles, setLoveParticles] = useState([])
  const particleId = useRef(0)
  const particleTimers = useRef([])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [sceneIndex])

  useEffect(() => () => {
    particleTimers.current.forEach((timer) => window.clearTimeout(timer))
  }, [])

  const releaseLove = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const burst = Array.from({ length: 7 }, (_, index) => {
      particleId.current += 1
      return {
        id: particleId.current,
        x: event.clientX,
        y: event.clientY,
        emoji: ['❤️', '💕', '💗', '♥', '💖'][index % 5],
        delay: `${index * 0.055}s`,
        drift: `${-65 + Math.random() * 130}px`,
        spin: `${-35 + Math.random() * 70}deg`,
        size: `${18 + Math.random() * 11}px`,
      }
    })

    setLoveParticles((current) => [...current.slice(-28), ...burst])

    burst.forEach((particle) => {
      const timer = window.setTimeout(() => {
        setLoveParticles((current) => current.filter((item) => item.id !== particle.id))
      }, 2200)
      particleTimers.current.push(timer)
    })
  }

  const goForward = () => {
    setDirection('forward')
    setSceneIndex((current) => Math.min(current + 1, scenes.length - 1))
  }

  const goBack = () => {
    setDirection('backward')
    setSceneIndex((current) => Math.max(current - 1, 0))
  }

  return (
    <main className="app-shell" onPointerDown={releaseLove}>
      {loveParticles.map((particle) => (
        <span
          className="love-drop"
          key={particle.id}
          aria-hidden="true"
          style={{
            '--love-x': `${particle.x}px`,
            '--love-y': `${particle.y}px`,
            '--love-drift': particle.drift,
            '--love-spin': particle.spin,
            '--love-delay': particle.delay,
            '--love-size': particle.size,
          }}
        >
          {particle.emoji}
        </span>
      ))}

      <div className="falling-hearts" aria-hidden="true">
        {Array.from({ length: 14 }, (_, index) => (
          <span
            key={index}
            style={{
              '--heart-left': `${5 + ((index * 29) % 92)}%`,
              '--heart-delay': `${(index % 7) * -1.25}s`,
              '--heart-duration': `${7.5 + (index % 5) * 1.1}s`,
              '--heart-size': `${14 + (index % 4) * 5}px`,
              '--heart-drift': `${-38 + (index % 6) * 15}px`,
              '--heart-drift-end': `${28 - (index % 6) * 12}px`,
            }}
          >
            {index % 3 === 0 ? '♥' : '❤️'}
          </span>
        ))}
      </div>
      <div className="ambient-layer" aria-hidden="true">
        <span className="glow glow-one" />
        <span className="glow glow-two" />
        {Array.from({ length: 18 }, (_, index) => (
          <span
            className="spark"
            key={index}
            style={{
              '--x': `${(index * 37) % 100}%`,
              '--y': `${(index * 61) % 92}%`,
              '--delay': `${(index % 7) * 0.6}s`,
              '--size': `${2 + (index % 3)}px`,
            }}
          />
        ))}
      </div>

      <BackgroundMusic />

      <div
        key={scenes[sceneIndex]}
        className={`scene scene-${direction}`}
      >
        {sceneIndex === 0 && <OpeningEnvelope onOpen={goForward} />}
        {sceneIndex === 1 && (
          <MemoryReveal onNext={goForward} onBack={goBack} />
        )}
        {sceneIndex === 2 && (
          <LoveLetter onNext={goForward} onBack={goBack} />
        )}
        {sceneIndex === 3 && (
          <NewYearWishes onNext={goForward} onBack={goBack} />
        )}
        {sceneIndex === 4 && <FireworksFinale onBack={goBack} />}
      </div>

      {sceneIndex > 0 && (
        <div className="progress-dots" aria-label={`Scene ${sceneIndex + 1} of ${scenes.length}`}>
          {scenes.map((scene, index) => (
            <span
              key={scene}
              className={index === sceneIndex ? 'active' : ''}
              aria-hidden="true"
            />
          ))}
        </div>
      )}
    </main>
  )
}

export default App
