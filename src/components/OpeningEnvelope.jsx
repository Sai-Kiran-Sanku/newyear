import { useEffect, useState } from 'react'

const openingMemories = [
  { src: '/images/memory-one.jpg', alt: 'Our hands together' },
  { src: '/images/memory-two.jpg', alt: 'A favourite moment written by Motu' },
  { src: '/images/memory-note-one.jpg', alt: 'A heartfelt letter from Motu' },
  { src: '/images/memory-note-two.jpg', alt: 'A sweet rice note for Motu' },
]

function OpeningEnvelope({ onOpen }) {
  const [opening, setOpening] = useState(false)
  const [memoryIndex, setMemoryIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setMemoryIndex((current) => (current + 1) % openingMemories.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [])

  const openEnvelope = () => {
    if (opening) return
    setOpening(true)
    window.setTimeout(onOpen, 1050)
  }

  return (
    <section className="opening scene-panel" aria-labelledby="opening-title">
      <div className="night-stars" aria-hidden="true" />
      <div className="opening-copy">
        <p className="eyebrow">A little surprise, Motu</p>
        <h1 id="opening-title">
          Before we step into another year,
          <span>I have something special for you...</span>
        </h1>
      </div>

      <div className="opening-memories" aria-label="A few of our favourite memories">
        {openingMemories.map((memory, index) => (
          <img
            key={memory.src}
            src={memory.src}
            alt={memory.alt}
            className={index === memoryIndex ? 'active' : ''}
            aria-hidden={index !== memoryIndex}
          />
        ))}
        <span className="opening-memories-label">a few of our favourite moments</span>
        <div className="memory-dots" aria-hidden="true">
          {openingMemories.map((memory, index) => (
            <i key={memory.src} className={index === memoryIndex ? 'active' : ''} />
          ))}
        </div>
      </div>

      <button
        className={`envelope-button ${opening ? 'is-opening' : ''}`}
        type="button"
        onClick={openEnvelope}
        aria-label="Open your surprise"
      >
        <span className="envelope-shadow" />
        <span className="envelope">
          <span className="letter-note">
            <span>For you</span>
            <span className="tiny-heart">♥</span>
          </span>
          <span className="envelope-flap" />
          <span className="wax-seal">
            <span>♥</span>
          </span>
        </span>
      </button>

      <button className="primary-button" type="button" onClick={openEnvelope}>
        <span>Open Your Surprise</span>
        <span aria-hidden="true">♥</span>
      </button>
    </section>
  )
}

export default OpeningEnvelope
