
import { useState } from 'react'
import { figures } from '../data/figures'

const tabs = [
  { id: 'story', label: 'Her Story' },
  { id: 'contribution', label: 'Her Contributions' },
  { id: 'legacy', label: 'Her Legacy' }
]

function Timeline() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeTab, setActiveTab] = useState('story')

  const figure = figures[activeIndex]

  function selectFigure(index) {
    if (index < 0 || index >= figures.length) return

    setActiveIndex(index)
    setActiveTab('story')
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      selectFigure(activeIndex + 1)
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      selectFigure(activeIndex - 1)
    }
  }

  return (
    <div
      className="timeline"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Interactive historical timeline"
    >
      <div className="timeline-track">
        {figures.map((person, index) => (
          <button
            key={person.id}
            className={`timeline-point ${
              index === activeIndex ? 'active' : ''
            }`}
            onClick={() => selectFigure(index)}
            aria-pressed={index === activeIndex}
            aria-label={`${person.period}: ${person.name}`}
          >
            <span className="timeline-date">
              {person.period}
            </span>

            <span className="timeline-dot"></span>

            <span className="timeline-name">
              {person.name}
            </span>
          </button>
        ))}
      </div>

      <div className="figure-display" key={figure.id}>
        <div className="figure-portrait">
          {figure.image ? (
            <img src={figure.image} alt={figure.name} />
          ) : (
            <span className="portrait-placeholder">
              {figure.initials}
            </span>
          )}

          <span className="portrait-number">
            0{activeIndex + 1}
          </span>
        </div>

        <div className="figure-content">
          <span className="section-label">
            FIGURE 0{activeIndex + 1} / {figure.theme}
          </span>

          <h3>{figure.name}</h3>

          <span className="figure-years">
            {figure.years}
          </span>

          <div className="figure-tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={
                  activeTab === tab.id ? 'active' : ''
                }
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={activeTab === tab.id}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p
            className="figure-description"
            key={`${figure.id}-${activeTab}`}
            aria-live="polite"
          >
            {figure[activeTab]}
          </p>
        </div>
      </div>

      <div className="timeline-controls">
        <button
          onClick={() => selectFigure(activeIndex - 1)}
          disabled={activeIndex === 0}
        >
          ← Previous
        </button>

        <span>
          0{activeIndex + 1} / 0{figures.length}
        </span>

        <button
          onClick={() => selectFigure(activeIndex + 1)}
          disabled={activeIndex === figures.length - 1}
        >
          Next figure →
        </button>
      </div>
    </div>
  )
}

export default Timeline
