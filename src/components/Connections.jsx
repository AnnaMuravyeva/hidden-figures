import { useState } from 'react'
import { figures } from '../data/figures'

const themes = [
  {
    name: 'Black Nationalism',
    figures: ['gordon', 'moore'],
    description:
      'Gordon and Moore illustrate how Black women helped shape ideas of Black nationalism and self-determination.'
  },
  {
    name: 'Reparations',
    figures: ['moore'],
    description:
      'Moore connected the historical injustices of slavery to the ongoing struggle for reparations.'
  },
  {
    name: 'Education',
    figures: ['clark', 'harris'],
    description:
      'Clark and Harris demonstrate the importance of educators in the struggle for Black liberation.'
  },
  {
    name: 'Grassroots Organizing',
    figures: ['gordon', 'moore', 'clark', 'harris', 'richardson'],
    description:
      'Despite their different approaches, all five women demonstrate the importance of organizing communities to pursue political and social change.'
  },
  {
    name: 'Self-Defense',
    figures: ['richardson'],
    description:
      'Richardson demonstrates the role of self-defense within the broader struggle for civil rights.'
  }
]

function Connections() {
  const [activeTheme, setActiveTheme] = useState(0)

  const theme = themes[activeTheme]

  const nodes = figures.map((figure, index) => {
    const angle =
      (index / figures.length) * Math.PI * 2 - Math.PI / 2

    return {
      ...figure,
      x: 400 + Math.cos(angle) * 285,
      y: 280 + Math.sin(angle) * 205
    }
  })

  return (
    <section className="connections" id="connections">
      <span className="section-label">
        03 / CONNECTING THEIR STORIES
      </span>

      <h2>
        Different paths.
        <br />
        <em>Shared struggle.</em>
      </h2>

      <p className="connections-intro">
        Their approaches to liberation were not identical.
        Explore the ideas and strategies that connect
        these five women.
      </p>

      <div className="theme-buttons">
        {themes.map((item, index) => (
          <button
            key={item.name}
            className={activeTheme === index ? 'active' : ''}
            onClick={() => setActiveTheme(index)}
            aria-pressed={activeTheme === index}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="network-container">
        <svg
          className="network"
          viewBox="0 0 800 570"
          role="img"
          aria-label={`Historical figures connected to ${theme.name}: ${
            figures
              .filter(f => theme.figures.includes(f.id))
              .map(f => f.name)
              .join(', ')
          }`}
        >
          <defs>
            {nodes.map(node => (
              <clipPath
                key={node.id}
                id={`clip-${node.id}`}
              >
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="47"
                />
              </clipPath>
            ))}
          </defs>

          {nodes.map(node => (
            <line
              key={`line-${node.id}`}
              x1="400"
              y1="280"
              x2={node.x}
              y2={node.y}
              className={`network-line ${
                theme.figures.includes(node.id)
                  ? 'active'
                  : ''
              }`}
            />
          ))}

          <circle
            cx="400"
            cy="280"
            r="85"
            className="network-center"
          />

          <circle
            cx="400"
            cy="280"
            r="96"
            className="network-center-ring"
          />

          <text
            x="400"
            textAnchor="middle"
            className="network-theme-label"
          >
            {theme.name.split(' ').map((word, index, words) => (
              <tspan
                key={index}
                x="400"
                y={280 + (index - (words.length - 1) / 2) * 25 + 6}
              >
                {word}
              </tspan>
            ))}
          </text>

          {nodes.map(node => (
            <g
              key={node.id}
              className={`network-node ${
                theme.figures.includes(node.id)
                  ? 'active'
                  : ''
              }`}
            >
              <circle
                cx={node.x}
                cy={node.y}
                r="53"
                className="network-node-border"
              />

              {node.image ? (
                <image
                  href={node.image}
                  x={node.x - 47}
                  y={node.y - 47}
                  width="94"
                  height="94"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath={`url(#clip-${node.id})`}
                  className="network-portrait"
                />
              ) : (
                <text
                  x={node.x}
                  y={node.y + 7}
                  textAnchor="middle"
                  className="network-name"
                >
                  {node.initials}
                </text>
              )}

              <text
                x={node.x}
                y={node.y + 75}
                textAnchor="middle"
                className="network-name"
              >
                {node.name.split(' ').slice(-1)[0]}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div
        className="theme-description"
        key={activeTheme}
        aria-live="polite"
      >
        <span className="section-label">
          EXPLORING THE CONNECTION
        </span>

        <h3>{theme.name}</h3>

        <p>{theme.description}</p>

        <div className="connected-names">
          {figures
            .filter(figure => theme.figures.includes(figure.id))
            .map(figure => (
              <span key={figure.id}>{figure.name}</span>
            ))}
        </div>
      </div>
    </section>
  )
}

export default Connections
