import { useState, useEffect } from 'react'
import './App.css'

const WEEKS = 6
const MANTRAS = [
  "I Will Go At My Own Pace!",
  "I Will Remember To Take Up Space!",
  "I Will Keep Showing Up For Me!",
  "I Will Rest When My Body Needs It!",
  "I Will Not Be A Jerk To Myself!"
]

const EMPTY_STARS = (goal) => Array(goal).fill(false)
const EMPTY_WEEKS = (goal) => Array(WEEKS).fill(null).map(() => EMPTY_STARS(goal))

const STAR_FILLED = '⭐'
const STAR_EMPTY = '☆'

function useLocalStorage(key, init) {
  const [val, setVal] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored ? JSON.parse(stored) : init
    } catch { return init }
  })
  const set = (v) => {
    setVal(v)
    localStorage.setItem(key, JSON.stringify(v))
  }
  return [val, set]
}

export default function App() {
  const [name, setName] = useLocalStorage('slw_name', '')
  const [goal, setGoal] = useLocalStorage('slw_goal', 4)
  const [startDate, setStartDate] = useLocalStorage('slw_date', '')
  const [myWhy, setMyWhy] = useLocalStorage('slw_why', '')
  const [celebration, setCelebration] = useLocalStorage('slw_celebrate', '')
  const [stars, setStars] = useLocalStorage('slw_stars', EMPTY_WEEKS(4))
  const [saved, setSaved] = useState(false)

  // Resize stars grid if goal changes
  useEffect(() => {
    setStars(prev => {
      return Array(WEEKS).fill(null).map((_, w) => {
        const existing = prev[w] || []
        if (existing.length === goal) return existing
        if (existing.length > goal) return existing.slice(0, goal)
        return [...existing, ...Array(goal - existing.length).fill(false)]
      })
    })
  }, [goal])

  const toggleStar = (week, day) => {
    setStars(prev => {
      const next = prev.map(r => [...r])
      next[week][day] = !next[week][day]
      return next
    })
  }

  const weekComplete = (week) => stars[week]?.every(Boolean)
  const totalStars = stars.flat().filter(Boolean).length
  const totalPossible = WEEKS * goal
  const pct = Math.round((totalStars / totalPossible) * 100)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="app">
      <div className="card">
        {/* TITLE */}
        <h1 className="title">SILLY LITTLE <span>★</span> WORKOUTS</h1>
        <p className="tagline">
          Fit Is Not A Body Type! • Good Enough Is Good Enough! • Trying Your Best Looks Different Every Day! • More Is Not Always More! • Showing Up Is Still An Achievement!
        </p>

        {/* META */}
        <div className="meta-row">
          <div className="meta-field">
            <label>Your Name</label>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Fiona"
            />
          </div>
          <div className="meta-field" style={{ maxWidth: 120 }}>
            <label>Weekly Goal ⭐</label>
            <input
              type="number"
              min={1}
              max={7}
              value={goal}
              onChange={e => setGoal(Number(e.target.value))}
            />
          </div>
          <div className="meta-field">
            <label>Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
            />
          </div>
        </div>

        {/* PROGRESS */}
        <div className="progress-wrap">
          <div className="progress-label">
            <span>Overall Progress</span>
            <span>{totalStars} / {totalPossible} stars ✨</span>
          </div>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <hr className="divider" />

        {/* CHART HEADER */}
        <div className="chart-header">
          <span>Week</span>
          <span>Stars</span>
          <span className="col-complete">Done?</span>
        </div>

        {/* WEEKS */}
        {stars.map((weekStars, w) => (
          <div className="week-row" key={w}>
            <div className="week-label">Week {w + 1}</div>
            <div className="stars-row">
              {weekStars.map((filled, d) => (
                <button
                  key={d}
                  className={`star-btn ${filled ? 'filled' : ''}`}
                  onClick={() => toggleStar(w, d)}
                  title={filled ? 'Unmark workout' : 'Mark workout done!'}
                >
                  {filled ? STAR_FILLED : STAR_EMPTY}
                </button>
              ))}
            </div>
            <div className="week-check">
              {weekComplete(w) ? '✅' : '⬜'}
            </div>
          </div>
        ))}

        <hr className="divider" />

        {/* MY WHY + CELEBRATION */}
        <div className="bottom-grid">
          <div className="bottom-field">
            <label>My Why</label>
            <textarea
              value={myWhy}
              onChange={e => setMyWhy(e.target.value)}
              placeholder="Why are you doing this? 💛"
            />
          </div>
          <div className="bottom-field">
            <label>Celebration Plan 🎉</label>
            <textarea
              value={celebration}
              onChange={e => setCelebration(e.target.value)}
              placeholder="What will you treat yourself to?"
            />
          </div>
        </div>

        {/* MANTRAS */}
        <div className="mantras">
          {MANTRAS.join(' • ')}
        </div>

        {/* SAVE */}
        <button className="save-btn" onClick={handleSave}>
          ⭐ Save My Progress ⭐
        </button>
        {saved && <p className="saved-msg">Saved! You're doing amazing 💪✨</p>}
      </div>
    </div>
  )
}
