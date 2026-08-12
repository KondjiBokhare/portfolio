import Card from '../../components/card/card'

const servicesList = [
  {
    title: 'Full-Stack Web Applications',
    description: 'Complete web applications with React frontend, Node.js backend, and MongoDB database. From MVP to production-ready solutions.',
    tags: ['React', 'Node.js', 'MongoDB', 'APIs'],
  },
  {
    title: 'Frontend Development',
    description: 'Modern, responsive UI builds with React and Vite. Fast, accessible, and optimized for conversion and user experience.',
    tags: ['React', 'Responsive', 'Performance', 'UX'],
  },
  {
    title: 'Backend & API Development',
    description: 'Robust Node.js APIs, database design, authentication, and server architecture. Built to scale with your business.',
    tags: ['Node.js', 'MongoDB', 'REST APIs', 'Authentication'],
  },
  {
    title: 'Web App Modernization',
    description: 'Upgrade legacy applications with modern frameworks. Improve performance, maintainability, and user experience.',
    tags: ['Refactoring', 'React', 'Performance', 'Modernization'],
  },
]

const Services = () => {
  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">Services</p>
        <h1>Full-stack solutions for startups, freelancers, and growing businesses.</h1>
      </div>

      <div className="card-grid">
        {servicesList.map((service) => (
          <Card key={service.title} {...service} />
        ))}
      </div>

      <div className="cta-banner">
        <h3>Ready to start your project?</h3>
        <p>Let's discuss your requirements and find the best solution for your needs. No project is too small or too complex.</p>
        <a href="#contact" className="button button-primary">
          Request a quote
        </a>
      </div>
    </section>
  )
}

export default Services