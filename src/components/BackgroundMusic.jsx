import { useEffect, useRef, useState } from 'react'

function BackgroundMusic() {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef(null)
  const nodesRef = useRef([])

  const stopAudio = () => {
    nodesRef.current.forEach((node) => {
      try { node.stop() } catch { /* Node may already be stopped. */ }
    })
    nodesRef.current = []
  }

  useEffect(() => () => {
    nodesRef.current.forEach((node) => {
      try { node.stop() } catch { /* Node may already be stopped. */ }
    })
  }, [])

  const toggleMusic = () => {
    if (playing) {
      stopAudio()
      setPlaying(false)
      return
    }

    const AudioContext = window.AudioContext || window.webkitAudioContext
    if (!AudioContext) return

    if (!audioRef.current) audioRef.current = new AudioContext()
    const context = audioRef.current
    if (context.state === 'suspended') context.resume()

    const master = context.createGain()
    master.gain.setValueAtTime(0.0001, context.currentTime)
    master.gain.exponentialRampToValueAtTime(0.035, context.currentTime + 1.5)
    master.connect(context.destination)

    const chords = [130.81, 164.81, 196, 220]
    chords.forEach((frequency, index) => {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = index === 0 ? 'sine' : 'triangle'
      oscillator.frequency.value = frequency
      gain.gain.value = 0.38 / (index + 1)
      oscillator.connect(gain)
      gain.connect(master)
      oscillator.start()
      nodesRef.current.push(oscillator)
    })
    setPlaying(true)
  }

  return (
    <button
      className={`music-control ${playing ? 'playing' : ''}`}
      type="button"
      onClick={toggleMusic}
      aria-label={playing ? 'Pause background music' : 'Play background music'}
      title={playing ? 'Pause music' : 'Play music'}
    >
      <span className="music-bars" aria-hidden="true">
        <i /><i /><i />
      </span>
      <span>{playing ? 'Music on' : 'Music'}</span>
    </button>
  )
}

export default BackgroundMusic
