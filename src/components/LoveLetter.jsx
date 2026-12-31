function LoveLetter({ onNext, onBack }) {
  return (
    <section className="letter-section scene-panel" aria-labelledby="letter-title">
      <div className="section-heading">
        <p className="eyebrow">Just so you know</p>
        <h2 id="letter-title">A Message From My Heart</h2>
      </div>

      <article className="love-letter">
        <span className="letter-date">31 · 12 · 2026</span>
        <p className="letter-greeting">Motu,</p>
        <div className="letter-body">
          <p>
            Loving you has made ordinary days feel extraordinary.
            Every laugh, every quiet moment, every small adventure with you
            has become a memory I hold a little closer.
          </p>
          <p>
            As 2027 begins, I am not wishing for a perfect year.
            I am wishing for more of you — more us — through every
            beautiful and imperfect moment that comes our way.
          </p>
          <p>
            Thank you for being my comfort, my happiness, and my favourite person.
          </p>
        </div>
        <p className="letter-signoff">Forever yours,</p>
        <p className="letter-signature">Your person ♥</p>
      </article>

      <div className="navigation-row">
        <button className="text-button" type="button" onClick={onBack}>← Back</button>
        <button className="primary-button compact" type="button" onClick={onNext}>
          <span>Read my wishes</span><span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  )
}

export default LoveLetter
