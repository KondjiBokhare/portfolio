import Hero from '../../components/hero/hero'
import Card from '../../components/card/card'

const skills = [
  {
    title: 'Full-Stack Development',
    description: 'Building complete applications using MERN stack (React, Node.js, MongoDB) and Django. Experience with both frontend and backend development.',
    tags: ['React', 'Node.js', 'Django', 'Full-Stack'],
  },
  {
    title: 'Backend & APIs',
    description: 'Developing robust REST APIs with Node.js and Express. Strong foundation in server-side development, database design, and backend architecture.',
    tags: ['Node.js', 'Express', 'APIs', 'Spring Boot'],
  },
  {
    title: 'Database Design',
    description: 'Experience with both SQL (MySQL, Oracle) and NoSQL (MongoDB) databases. Understanding of data modeling, optimization, and database concepts.',
    tags: ['MongoDB', 'MySQL', 'Database Design', 'DBMS'],
  },
]

const projects = [
  {
    title: 'Full-Stack Web Applications',
    description: 'Built multiple full-stack projects using MERN and Django stacks with user authentication, real-time features, and complex business logic.',
    tags: ['MERN', 'Django', 'Full-Stack', 'Real-time'],
  },
  {
    title: 'Database-Driven Systems',
    description: 'Developed systems managing complex data models with proper schema design, relationships, and optimization for performance.',
    tags: ['MongoDB', 'MySQL', 'Database Design', 'Optimization'],
  },
  {
    title: 'REST APIs & Backend Services',
    description: 'Created RESTful APIs using Node.js, Express, and Spring Boot with proper authentication, error handling, and documentation.',
    tags: ['REST APIs', 'Node.js', 'Spring Boot', 'Backend'],
  },
]

const technologies = ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Java', 'Spring Boot', 'Django', 'Python', 'JavaScript', 'MySQL', 'HTML/CSS']

const Home = () => {
  return (
    <div className="home-page">
      <Hero
        eyebrow="Software Developer (Fresher)"
        title="Building scalable web applications with modern technology."
        description="Motivated developer with strong foundation in full-stack development (MERN & Django), Java, and Python. Experienced in building real-world web applications and REST APIs. Seeking internship or entry-level opportunities to grow and contribute."
        primaryLabel="View my work"
        primaryHref="#projects"
        secondaryLabel="Learn more"
        secondaryHref="#about"
      />

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">What I can do</p>
          <h2>My core strengths</h2>
        </div>
        <div className="card-grid">
          {skills.map((skill) => (
            <Card key={skill.title} {...skill} />
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Types of work</p>
          <h2>What I specialize in</h2>
        </div>
        <div className="card-grid">
          {projects.map((project) => (
            <Card key={project.title} {...project} />
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Technologies</p>
          <h2>Tools and stacks I use</h2>
        </div>
        <div className="tech-list">
          {technologies.map((tech) => (
            <span key={tech} className="tech-chip">
              {tech}
            </span>
          ))}
        </div>
      </section>

      <section className="cta-banner">
        <h3>Ready to start my career</h3>
        <p>I'm actively seeking internship and entry-level opportunities to apply my skills, contribute to real projects, and grow as a software developer in a collaborative team environment.</p>
        <a href="#contact" className="button button-primary">
          Get in touch
        </a>
      </section>
    </div>
  )
}

export default Home