import { useState, useEffect } from 'react'
import './App.css'
import Timeline from './components/Timeline'
import Connections from './components/Connections'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const explore = () => {
    document.getElementById('exhibition').scrollIntoView({
      behavior: 'smooth'
    })
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#home" className="logo">
          HIDDEN<span>FIGURES.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#exhibition">Explore</a>
          <a href="#connections">Connections</a>
          <a href="#sources">Sources</a>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-image">
            <span className="hero-number" aria-hidden="true">
              05
            </span>
          </div>
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <div className="eyebrow">
              AN INTERACTIVE HISTORICAL EXHIBITION
            </div>

            <h1>
              Hidden<br />
              Figures<span className="title-dot">.</span>
            </h1>

            <h2>Of the Black Liberation Movements</h2>

            <p className="hero-description">
              Five women. Different paths. A shared struggle
              for liberation. Discover the stories history
              has too often overlooked.
            </p>

            <button className="explore-button" onClick={explore}>
              Explore their stories
              <span className="button-arrow">↘</span>
            </button>
          </div>

          <div className="hero-footer">
            <span>ANNA MURAVYEVA · NDEYE KHADIDIATOU MBODJ</span>
            <span>01 — 05</span>
          </div>
        </section>

        <section className="introduction" id="about">
          <span className="section-label">01 / THE INTRODUCTION</span>

          <h2>
            History remembers the movements.
            <br />
            <em>But who does it forget?</em>
          </h2>

          <p>
            Black women have always been foundational members
            of Black liberation movements. Yet their contributions
            have often been overshadowed by those of their male
            counterparts.
          </p>

          <p>
            Through this project, we hope to bring forward other
            women whose names deserve to be up there with Martin
            Luther King, Rosa Parks, and more. Women whose work
            has served, and continues to serve Black communities.
          </p>

          <p>
            Inspired by Ashley D. Farmer's Queen Mother, this
            exhibition explores the lives, work, and legacies
            of five women whose activism helped shape the
            struggle for Black liberation.
          </p>

          <button className="text-button" onClick={explore}>
            Meet the women <span>↓</span>
          </button>
        </section>

        <section className="exhibition" id="exhibition">
          <span className="section-label">02 / THE EXHIBITION</span>
          <h2>Five women. Five stories.</h2>
          <p>
            Explore the lives and legacies of the women
            who helped shape Black liberation movements.
            The timeline highlights key periods and milestones
            in each woman's activism.
          </p>

          <Timeline />
        </section>
        <Connections />
        <section className="sources" id="sources">
          <span className="section-label">04 / THE ARCHIVE</span>
          <h2>Sources &amp; Further Reading</h2>

          <p style={{ marginBottom: "1.25rem", overflowWrap: "anywhere" }}>
            Barnett, B. M. (1993). Invisible southern Black women leaders in the civil rights movement: The triple constraints of gender, race, and class.
            <em>Gender &amp; Society, 7</em>(2), 162–182.
            {" "}
            <a href="https://www.jstor.org/stable/189576" target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold)", textDecoration: "underline" }}>
              Read source ↗
            </a>
          </p>

          <p style={{ marginBottom: "1.25rem", overflowWrap: "anywhere" }}>
            Duran, J. (2015/2016). Women of the civil rights movement: Black feminism and social progress.
            <em>Philosophia Africana, 17</em>(2), 65–73.
            {" "}
            <a href="https://doi.org/10.5840/philafricana2015/20161727" target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold)", textDecoration: "underline" }}>
              Read source ↗
            </a>
          </p>

          <p style={{ marginBottom: "1.25rem", overflowWrap: "anywhere" }}>
            Farmer, A. D. (2025).
            <em>Queen mother: Black nationalism, reparations, and the untold story of Audley Moore.</em> Pantheon.
          </p>

          <p style={{ marginBottom: "1.25rem", overflowWrap: "anywhere" }}>
            Gyant, L. (1996). Passing the torch: African American women in the civil rights movement.
            <em>Journal of Black Studies, 26</em>(5), 629–647.
            {" "}
            <a href="https://www.jstor.org/stable/2784888" target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold)", textDecoration: "underline" }}>
              Read source ↗
            </a>
          </p>

          <p style={{ marginBottom: "1.25rem", overflowWrap: "anywhere" }}>
            Hall, J. D., Walker, E. P., Charron, K. M., Cline, D. P., &amp; Clark, S. P. (2010). Voices from the Southern Oral History Program: “I train the people to do their own talking”: Septima Clark and women in the civil rights movement.
            <em>Southern Cultures, 16</em>(2), 31–52.
            {" "}
            <a href="https://www.jstor.org/stable/26214111" target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold)", textDecoration: "underline" }}>
              Read source ↗
            </a>
          </p>

          <p style={{ marginBottom: "1.25rem", overflowWrap: "anywhere" }}>
            Harris, M. (1996, July 17). Still working to ‘get it right’.
            <em>The Washington Post</em>, p. A13.
          </p>

          <p style={{ marginBottom: "1.25rem", overflowWrap: "anywhere" }}>
            Lott, M. (2017). The relationship between the “invisibility” of African American women in the American civil rights movement of the 1950s and 1960s and their portrayal in modern film.
            <em>Journal of Black Studies, 48</em>(4), 331–354.
            {" "}
            <a href="https://doi.org/10.1177/0021934717696758" target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold)", textDecoration: "underline" }}>
              Read source ↗
            </a>
          </p>

          <p style={{ marginBottom: "1.25rem", overflowWrap: "anywhere" }}>
            Nance, T. A. (1996). Hearing the missing voice.
            <em>Journal of Black Studies, 26</em>(5), 543–559.
            {" "}
            <a href="https://www.jstor.org/stable/2784882" target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold)", textDecoration: "underline" }}>
              Read source ↗
            </a>
          </p>

          <p style={{ marginBottom: "1.25rem", overflowWrap: "anywhere" }}>
            Young, J. A. (2022). Gloria Richardson, armed self-defense, and Black liberation in Cambridge, Maryland.
            <em>The Journal of African American History, 107</em>(2), 212–237.
            {" "}
            <a href="https://doi.org/10.1086/718997" target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold)", textDecoration: "underline" }}>
              Read source ↗
            </a>
          </p>

          {/* Image credits will be added once the original photo sources are confirmed. */}
        </section>
      </main>

      <footer className="site-footer">
        <span>HIDDEN FIGURES.</span>
        <span>AFPRL 101 — Final Project</span>
      </footer>
    </>
  )
}

export default App


