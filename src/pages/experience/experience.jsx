const Experience = () => {
  const experiences = [
    {
      role: 'Master of Computer Applications (MCA)',
      company: 'SPPU, Pune',
      period: 'Pursuing',
      description: 'Advanced studies in computer applications with focus on software development, database systems, and enterprise architecture.',
      achievements: [
        'Coursework: Data Structures, Algorithms, DBMS, SDLC, REST APIs',
        'Strong foundation in backend and full-stack development',
        'Hands-on project experience with MERN and Django stacks',
        'Familiar with Agile methodology and version control systems',
      ],
      technologies: ['Java', 'Python', 'Spring Boot', 'Django', 'React.js', 'Node.js'],
    },
    {
      role: 'Bachelor of Science in Computer Science',
      company: 'SRTMUN, Nanded',
      period: 'Completed',
      description: 'Comprehensive undergraduate program building fundamentals in computer science, programming, and software engineering.',
      achievements: [
        'Strong programming fundamentals in Java and Python',
        'Database design and management concepts',
        'Web development and software development life cycle',
        'Data structures and algorithms expertise',
      ],
      technologies: ['Java', 'Python', 'C++', 'Database Design', 'Web Technologies'],
    },
    {
      role: 'Fresher Software Developer',
      company: 'Seeking Internship & Entry-Level Opportunities',
      period: '2024 - Present',
      description: 'Motivated software developer with strong foundation in full-stack development. Building real-world projects and seeking opportunities to contribute to innovative teams.',
      achievements: [
        'Participated in hackathons and coding competitions',
        'Self-learner with hands-on project experience',
        'Developed 2+ full-stack web applications from scratch',
        'Strong problem-solving and coding skills',
      ],
      technologies: ['Full-Stack', 'MERN Stack', 'Django', 'Spring Boot', 'REST APIs'],
    },
  ]

  return (
    <section className="page-section experience-section">
      <div className="section-heading">
        <p className="eyebrow">Education & Background</p>
        <h2>My journey as a software developer</h2>
      </div>

      <div className="experience-timeline">
        {experiences.map((exp, index) => (
          <div key={index} className="experience-card">
            <div className="experience-header">
              <div>
                <h3 className="experience-role">{exp.role}</h3>
                <p className="experience-company">{exp.company}</p>
              </div>
              <p className="experience-period">{exp.period}</p>
            </div>

            <p className="experience-description">{exp.description}</p>

            <div className="achievements-section">
              <p className="achievements-label">Highlights:</p>
              <ul className="achievements-list">
                {exp.achievements.map((achievement, idx) => (
                  <li key={idx}>{achievement}</li>
                ))}
              </ul>
            </div>

            <div className="tech-tags">
              {exp.technologies.map((tech) => (
                <span key={tech} className="tech-chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="cta-banner">
        <h3>Ready to launch my career</h3>
        <p>I'm actively seeking internship and entry-level opportunities to apply my skills and grow as a software developer in a collaborative environment.</p>
        <a href="#contact" className="button button-primary">
          Let's connect
        </a>
      </div>
    </section>
  )
}

export default Experience
