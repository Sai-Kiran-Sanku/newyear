function MemoryReveal({ onNext, onBack }) {
  return (
    <section className="memory scene-panel" aria-labelledby="memory-title">
      <div className="section-heading">
        <p className="eyebrow">A moment I keep close</p>
        <h2 id="memory-title">Our Special Memory</h2>
      </div>

      <div className="memory-frame-wrap">
        <span className="memory-sparkle sparkle-a">✦</span>
        <span className="memory-sparkle sparkle-b">✦</span>
        <figure className="memory-frame">
          <img
            src="/images/memory-one.jpg"
            alt="A favourite moment of us"
          />
          <figcaption>2026 · my favourite chapter</figcaption>
        </figure>
      </div>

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
