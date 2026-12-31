import { useEffect, useState } from 'react'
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

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [sceneIndex])

  const goForward = () => {
    setDirection('forward')
    setSceneIndex((current) => Math.min(current + 1, scenes.length - 1))
  }

  const goBack = () => {
    setDirection('backward')
    setSceneIndex((current) => Math.max(current - 1, 0))
  }

  return (
    <main className="app-shell">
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
