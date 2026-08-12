import Card from '../../components/card/card'

const projectsList = [
  {
    title: 'Hospital Management System',
    description: 'Web-based Hospital Management System to manage patients, doctors, appointments, and medical records efficiently while reducing manual work and improving healthcare services.',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'MERN'],
  },
  {
    title: 'RentSportEquip - Sports Equipment Rental',
    description: 'Web-based Sports Equipment Rental System enabling users to browse, rent, and return sports equipment online while allowing administrators to manage inventory and bookings.',
    tags: ['Java', 'Spring Boot', 'MySQL', 'HTML/CSS', 'Full-Stack'],
  },
]

const Projects = () => {
  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">Projects & Experience</p>
        <h1>Real-world projects I've built</h1>
      </div>

      <div className="card-grid">
        {projectsList.map((project) => (
          <Card key={project.title} {...project} />
        ))}
      </div>

      <div className="project-details-section">
        <div className="project-detail">
          <h3>Hospital Management System</h3>
          <p><strong>Tech Stack:</strong> MongoDB, Express.js, React.js, Node.js (MERN)</p>
          <p><strong>GitHub:</strong> <a href="https://github.com/KondjiBokhare/hms" target="_blank" rel="noopener noreferrer">https://github.com/KondjiBokhare/hms</a></p>
          <div className="features-list">
            <p><strong>Features:</strong></p>
            <ul>
              <li>User authentication with role-based access (Admin, Doctor, Patient)</li>
              <li>Patient and doctor management system</li>
              <li>Appointment booking and scheduling</li>
              <li>Medical records management</li>
            </ul>
          </div>
        </div>

        <div className="project-detail">
          <h3>RentSportEquip - Sports Equipment Rental System</h3>
          <p><strong>Tech Stack:</strong> Java, Spring Boot, MySQL, HTML/CSS</p>
          <p><strong>GitHub:</strong> <a href="https://github.com/KondjiBokhare/rentsportequipments" target="_blank" rel="noopener noreferrer">https://github.com/KondjiBokhare/rentsportequipments</a></p>
          <div className="features-list">
            <p><strong>Features:</strong></p>
            <ul>
              <li>User authentication for Admin and Customer roles</li>
              <li>Equipment browsing and search functionality</li>
              <li>Online rental booking system</li>
              <li>Inventory management for administrators</li>
              <li>Booking tracking and management</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="cta-banner">
        <h3>Let's build something amazing together</h3>
        <p>I'm excited to work on challenging projects and grow as a developer. Check out my GitHub for more details and additional projects.</p>
        <a href="#contact" className="button button-primary">
          Get in touch
        </a>
      </div>
    </section>
  )
}

export default Projects
