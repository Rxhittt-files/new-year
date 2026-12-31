import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Stars,
  Clock3,
  CalendarDays,
  RotateCcw,
  Heart,
  MoonStar
} from 'lucide-react'

import './index.css'
import './styles/animations.css'

const scenes = [
  {
    number: '01',
    eyebrow: 'A NEW CHAPTER',
    title: 'Every ending is',
    highlight: 'a beginning.',
    description:
      'A new year is more than a date. It is a chance to create something beautiful.',
    icon: Sparkles
  },
  {
    number: '02',
    eyebrow: 'THE JOURNEY',
    title: 'Some moments',
    highlight: 'stay forever.',
    description:
      'Every little moment becomes a part of the story. Every experience leaves something behind.',
    icon: Stars
  },
  {
    number: '03',
    eyebrow: 'LOOKING AHEAD',
    title: 'The best is',
    highlight: 'yet to come.',
    description:
      'New dreams, new adventures and countless possibilities are waiting ahead.',
    icon: MoonStar
  }
]

function getCountdown() {
  const target = new Date('2027-01-01T00:00:00').getTime()
  const now = Date.now()
  const difference = Math.max(0, target - now)

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    finished: difference === 0
  }
}

function Countdown() {
  const [time, setTime] = useState(getCountdown)

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(getCountdown())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const units = [
    { label: 'DAYS', value: time.days },
    { label: 'HOURS', value: time.hours },
    { label: 'MINUTES', value: time.minutes },
    { label: 'SECONDS', value: time.seconds }
  ]

  return (
    <div className="countdown">
      {time.finished ? (
        <h2 className="countdown-finished">The new year is here!</h2>
      ) : (
        units.map((unit) => (
          <div className="time-unit" key={unit.label}>
            <span className="time-value">
              {String(unit.value).padStart(2, '0')}
            </span>
            <span className="time-label">{unit.label}</span>
          </div>
        ))
      )}
    </div>
  )
}

function Fireworks() {
  return (
    <div className="fireworks" aria-hidden="true">
      {Array.from({ length: 28 }, (_, index) => (
        <span
          key={index}
          className="firework-particle"
          style={{
            '--i': index,
            '--x': `${(index * 37) % 100}%`,
            '--delay': `${(index % 7) * 0.35}s`
          }}
        />
      ))}
    </div>
  )
}

export default function App() {
  const [screen, setScreen] = useState('intro')
  const [sceneIndex, setSceneIndex] = useState(0)

  const currentScene = scenes[sceneIndex]
  const SceneIcon = currentScene?.icon

  function beginJourney() {
    setScreen('journey')
    setSceneIndex(0)
  }

  function nextScene() {
    if (sceneIndex < scenes.length - 1) {
      setSceneIndex((previous) => previous + 1)
    } else {
      setScreen('countdown')
    }
  }

  function previousScene() {
    if (sceneIndex > 0) {
      setSceneIndex((previous) => previous - 1)
    } else {
      setScreen('intro')
    }
  }

  function restart() {
    setScreen('intro')
    setSceneIndex(0)
  }

  return (
    <main className="app-shell">
      <div className="ambient-glow glow-one" />
      <div className="ambient-glow glow-two" />

      <header className="topbar">
        <div className="brand">
          <span className="brand-symbol">✳</span>
          <span>THE NEW CHAPTER</span>
        </div>

        <div className="topbar-year">2027 EDITION</div>
      </header>

      {screen === 'intro' && (
        <section className="intro-screen screen-enter">
          <div className="intro-decoration">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="center-star">
              <Stars size={35} strokeWidth={1} />
            </div>
          </div>

          <div className="intro-content">
            <p className="eyebrow">
              <Sparkles size={14} /> A MOMENT TO REMEMBER
            </p>

            <h1>
              Happy New
              <span>Year 2027.</span>
            </h1>

            <p className="intro-description">
              A little journey together...
              <br />
              towards a beautiful new beginning.
            </p>

            <button className="primary-button" onClick={beginJourney}>
              BEGIN THE JOURNEY
              <ArrowRight size={17} />
            </button>

            <p className="intro-bottom">
              MADE WITH <Heart size={12} /> AND A LITTLE MAGIC
            </p>
          </div>

          <div className="vertical-note">A NEW STORY BEGINS</div>
        </section>
      )}

      {screen === 'journey' && (
        <section className="journey-screen screen-enter">
          <div className="section-counter">
            CHAPTER {currentScene.number} <span>/ 03</span>
          </div>

          <div className="journey-content">
            <div className="scene-icon">
              <SceneIcon size={34} strokeWidth={1.2} />
            </div>

            <p className="eyebrow">{currentScene.eyebrow}</p>

            <h2>
              {currentScene.title}
              <span>{currentScene.highlight}</span>
            </h2>

            <p className="scene-description">
              {currentScene.description}
            </p>

            <div className="scene-progress">
              {scenes.map((scene, index) => (
                <button
                  key={scene.number}
                  className={`progress-dot ${
                    index === sceneIndex ? 'active' : ''
                  }`}
                  onClick={() => setSceneIndex(index)}
                  aria-label={`Go to chapter ${scene.number}`}
                />
              ))}
            </div>

            <div className="journey-controls">
              <button className="back-button" onClick={previousScene}>
                <ArrowLeft size={16} />
                BACK
              </button>

              <button className="primary-button" onClick={nextScene}>
                {sceneIndex === scenes.length - 1
                  ? 'CONTINUE'
                  : 'NEXT CHAPTER'}
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </section>
      )}

      {screen === 'countdown' && (
        <section className="countdown-screen screen-enter">
          <div className="countdown-icon">
            <CalendarDays size={27} strokeWidth={1.2} />
          </div>

          <p className="eyebrow">THE MOMENT IS GETTING CLOSER</p>

          <h2>
            A new year.
            <span>A fresh beginning.</span>
          </h2>

          <p className="countdown-description">
            The countdown to a brand new chapter has begun.
          </p>

          <Countdown />

          <button
            className="primary-button"
            onClick={() => setScreen('finale')}
          >
            LET'S CELEBRATE
            <Sparkles size={17} />
          </button>
        </section>
      )}

      {screen === 'finale' && (
        <section className="finale-screen screen-enter">
          <Fireworks />

          <div className="finale-content">
            <div className="finale-star">
              <Sparkles size={32} />
            </div>

            <p className="eyebrow">A BRAND NEW BEGINNING</p>

            <h1>
              Happy New
              <span>Year 2027!</span>
            </h1>

            <p className="finale-message">
              May this year bring beautiful moments,
              <br />
              exciting adventures and endless possibilities.
            </p>

            <div className="finale-divider">
              <span />
              ✦
              <span />
            </div>

            <p className="finale-signature">HERE'S TO WHAT COMES NEXT.</p>

            <button className="restart-button" onClick={restart}>
              <RotateCcw size={15} />
              EXPERIENCE AGAIN
            </button>
          </div>
        </section>
      )}

      <footer className="bottom-bar">
        <div className="footer-left">
          <Clock3 size={13} />
          <span>TIME TO MAKE IT COUNT</span>
        </div>

        <div className="footer-right">
          <span>EST. 2027</span>
          <span className="footer-star">✦</span>
        </div>
      </footer>
    </main>
  )
}