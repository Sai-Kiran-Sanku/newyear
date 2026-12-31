import { useEffect, useRef, useState } from 'react'

function BackgroundMusic() {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => () => {
    if (audioRef.current) audioRef.current.pause()
  }, [])

  const toggleMusic = async () => {
    if (!audioRef.current) {
      audioRef.current = new Audio('/audio/soft-romantic-loop.wav')
      audioRef.current.loop = true
      audioRef.current.volume = 0.42
    }

    if (playing) {
      audioRef.current.pause()
      setPlaying(false)
    } else {
      try {
        await audioRef.current.play()
        setPlaying(true)
      } catch {
        setPlaying(false)
      }
    }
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
