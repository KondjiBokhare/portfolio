import heroImage from '../../assets/hero.png'

const Hero = ({ eyebrow, title, description, primaryLabel, primaryHref, secondaryLabel, secondaryHref }) => {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="hero-description">{description}</p>
        <div className="hero-actions">
          <a href={primaryHref} className="button button-primary">
            {primaryLabel}
          </a>
          <a href={secondaryHref} className="button button-secondary">
            {secondaryLabel}
          </a>
        </div>
      </div>
      <div className="hero-panel">
        <img src={heroImage} alt="" className="hero-visual" />
        <div className="hero-panel-content">
          <p className="panel-label">Developer toolkit</p>
          <h2>MERN, Django, Java and databases</h2>
          <div className="hero-stats" aria-label="Portfolio highlights">
            <span><strong>2+</strong> full-stack apps</span>
            <span><strong>6</strong> core stacks</span>
            <span><strong>100%</strong> growth mindset</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
