const skillsData = [
  {
    category: 'Programming Languages',
    skills: [
      { name: 'Java', level: 'Advanced', description: 'Core Java, Advanced Java, OOP concepts' },
      { name: 'Python', level: 'Advanced', description: 'Backend development, data structures, algorithms' },
      { name: 'JavaScript', level: 'Intermediate', description: 'ES6+, Frontend and backend applications' },
    ],
  },
  {
    category: 'Frontend Development',
    skills: [
      { name: 'React.js', level: 'Intermediate', description: 'Components, hooks, state management' },
      { name: 'HTML/CSS', level: 'Intermediate', description: 'Semantic HTML, CSS layouts, responsive design' },
      { name: 'Web Technologies', level: 'Intermediate', description: 'DOM manipulation, responsive web design' },
    ],
  },
  {
    category: 'Backend Development',
    skills: [
      { name: 'Node.js & Express.js', level: 'Intermediate', description: 'Server development, REST APIs, middleware' },
      { name: 'Spring Boot', level: 'Intermediate', description: 'Java backend framework, microservices' },
      { name: 'Django', level: 'Intermediate', description: 'Python web framework, ORM, authentication' },
    ],
  },
  {
    category: 'Databases',
    skills: [
      { name: 'MongoDB', level: 'Intermediate', description: 'NoSQL database, document modeling' },
      { name: 'MySQL', level: 'Intermediate', description: 'Relational database, SQL queries' },
      { name: 'Oracle', level: 'Beginner', description: 'Enterprise database concepts' },
    ],
  },
  {
    category: 'Tools & Concepts',
    skills: [
      { name: 'Git & GitHub', level: 'Intermediate', description: 'Version control, collaboration, repositories' },
      { name: 'Docker', level: 'Beginner', description: 'Containerization basics' },
      { name: 'Data Structures & Algorithms', level: 'Advanced', description: 'Problem-solving, competitive programming' },
    ],
  },
  {
    category: 'Software Concepts',
    skills: [
      { name: 'REST APIs', level: 'Intermediate', description: 'API design, HTTP methods, status codes' },
      { name: 'DBMS', level: 'Intermediate', description: 'Database design, normalization, relationships' },
      { name: 'OOP', level: 'Advanced', description: 'Inheritance, polymorphism, encapsulation' },
    ],
  },
]

const Skills = () => {
  return (
    <section className="page-section skills-section">
      <div className="section-heading">
        <p className="eyebrow">Technical Skills</p>
        <h1>Technologies and expertise I've developed</h1>
      </div>

      <div className="skills-grid">
        {skillsData.map((skillGroup, index) => (
          <div key={index} className="skill-category">
            <h3 className="category-title">{skillGroup.category}</h3>
            <div className="skills-list">
              {skillGroup.skills.map((skill, idx) => (
                <div key={idx} className="skill-item">
                  <div className="skill-header">
                    <h4 className="skill-name">{skill.name}</h4>
                    <span className="skill-level">{skill.level}</span>
                  </div>
                  <p className="skill-description">{skill.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="cta-banner">
        <h3>Always learning and improving</h3>
        <p>I'm committed to continuous learning and staying updated with the latest technologies. Participated in hackathons and actively expanding my skill set.</p>
        <a href="#contact" className="button button-primary">
          Connect with me
        </a>
      </div>
    </section>
  )
}

export default Skills
