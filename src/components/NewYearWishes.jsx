import { useState } from 'react'

const wishes = [
  { icon: '☀', title: 'Endless Happiness', text: 'May every morning bring a reason to smile and every night feel peaceful.' },
  { icon: '✦', title: 'Beautiful Dreams', text: 'May 2027 open every door you have worked for and surprise you with magic.' },
  { icon: '♡', title: 'Good Health', text: 'May you always feel strong, cared for, and surrounded by gentle energy.' },
  { icon: '∞', title: 'Us, Always', text: 'May we grow closer, laugh louder, and create a thousand more memories together.' },
]

function NewYearWishes({ onNext, onBack }) {
  const [revealed, setRevealed] = useState([])

  const reveal = (index) => {
    setRevealed((current) => current.includes(index) ? current : [...current, index])
  }

  return (
    <section className="wishes scene-panel" aria-labelledby="wishes-title">
      <div className="section-heading">
        <p className="eyebrow">A wish for every part of you</p>
        <h2 id="wishes-title">My Wishes for You in 2027</h2>
      </div>

      <div className="wish-grid">
        {wishes.map((wish, index) => {
          const isRevealed = revealed.includes(index)
          return (
            <button
              type="button"
              className={`wish-card ${isRevealed ? 'revealed' : ''}`}
              key={wish.title}
              onClick={() => reveal(index)}
              aria-expanded={isRevealed}
            >
              <span className="wish-number">0{index + 1}</span>
              <span className="wish-icon" aria-hidden="true">{wish.icon}</span>
              <span className="wish-title">{wish.title}</span>
              <span className="wish-copy">{isRevealed ? wish.text : 'Tap to reveal'}</span>
            </button>
          )
        })}
      </div>

      <div className="navigation-row">
        <button className="text-button" type="button" onClick={onBack}>← Back</button>
        <button className="primary-button compact" type="button" onClick={onNext}>
          <span>One last thing</span><span aria-hidden="true">♥</span>
        </button>
      </div>
    </section>
  )
}

export default NewYearWishes
