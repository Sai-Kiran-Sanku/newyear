import { useState } from 'react'

function MemoryReveal({ onNext, onBack }) {
  const [montageKey, setMontageKey] = useState(0)

  const replayMontage = () => setMontageKey((current) => current + 1)

  return (
    <section className="memory scene-panel" aria-labelledby="memory-title">
      <div className="section-heading">
        <p className="eyebrow">A moment I keep close</p>
        <h2 id="memory-title">Our Special Memory</h2>
      </div>

      <div className="memory-frame-wrap">
        <span className="memory-sparkle sparkle-a">✦</span>
        <span className="memory-sparkle sparkle-b">✦</span>
        <figure className="memory-frame memory-montage" key={montageKey}>
          <img
            className="montage-photo montage-one"
            src="/images/memory-one.jpg"
            alt="A favourite memory of us"
          />
          <img
            className="montage-photo montage-two"
            src="/images/memory-two.jpg"
            alt="Us together"
          />
          <span className="montage-vignette" aria-hidden="true" />
          <span className="montage-title" aria-live="polite">
            <small>you + me</small>
            <strong>moving into 2027</strong>
          </span>
          <figcaption>2026 · my favourite chapter</figcaption>
        </figure>
      </div>

      <button className="replay-montage" type="button" onClick={replayMontage}>
        <span aria-hidden="true">↻</span> Replay our moment
      </button>

      <p className="memory-caption">
        One of my favourite moments, and one of the many memories
        I want to carry into <strong>2027</strong>.
      </p>

      <div className="navigation-row">
        <button className="text-button" type="button" onClick={onBack}>← Back</button>
        <button className="primary-button compact" type="button" onClick={onNext}>
          <span>My heart has more</span><span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  )
}

export default MemoryReveal
