const About = () => {
  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">About me</p>
        <h1>Motivated fresher developer passionate about building scalable web applications.</h1>
      </div>

      <div className="about-grid">
        <article className="info-card">
          <h3>Who I am</h3>
          <p>
            I'm a Computer Science graduate pursuing Master of Computer Applications at SPPU, Pune. I'm a motivated software developer with strong foundation in full-stack development (MERN & Django), Java, Python, and database systems. I'm passionate about software engineering, backend development, and problem-solving through code.
          </p>
        </article>

        <article className="info-card">
          <h3>What drives me</h3>
          <p>
            I'm excited about building real-world applications that solve problems. I believe in writing clean, maintainable code and following best practices. I'm a strong self-learner who stays updated with latest technologies and enjoys collaborating with teams to create innovative solutions.
          </p>
        </article>
      </div>

      <div className="section-block">
        <div className="section-heading">
          <p className="eyebrow">My expertise</p>
          <h2>Technologies I work with</h2>
        </div>
        <div className="list-columns">
          <ul>
            <li>Programming: Java, Python, JavaScript</li>
            <li>Frontend: React.js, HTML, CSS</li>
            <li>Backend: Node.js, Express.js, Spring Boot, Django</li>
          </ul>
          <ul>
            <li>Databases: MongoDB, MySQL, Oracle</li>
            <li>Tools: Git, GitHub, Docker</li>
            <li>Concepts: Data Structures, Algorithms, REST APIs, DBMS</li>
          </ul>
        </div>
      </div>

      <div className="section-block">
        <div className="section-heading">
          <p className="eyebrow">My strengths</p>
          <h2>What I bring to the team</h2>
        </div>
        <ul className="strengths-list">
          <li><strong>Strong self-learner</strong> with hands-on project experience</li>
          <li><strong>Problem-solving mindset</strong> with good analytical skills</li>
          <li><strong>Full-stack development</strong> experience across MERN and Django stacks</li>
          <li><strong>Team player</strong> familiar with Agile methodology and version control</li>
          <li><strong>Passionate learner</strong> always exploring new technologies and best practices</li>
        </ul>
      </div>
    </section>
  )
}

export default About
