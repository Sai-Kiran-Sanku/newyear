import { useState } from 'react'

function OpeningEnvelope({ onOpen }) {
  const [opening, setOpening] = useState(false)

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
