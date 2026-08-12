const testimonials = [
  {
    name: 'Sarah Johnson',
    title: 'Startup Founder',
    message: 'Kondji built our MVP in record time. The code is clean, the deployment was seamless, and he communicated every step of the way. Highly recommended!',
    company: 'TechVentures Inc.',
  },
  {
    name: 'Michael Chen',
    title: 'E-commerce Manager',
    message: 'We needed a full-stack solution for our online store. Kondji delivered a scalable platform with great UX. He exceeded our expectations on timeline and quality.',
    company: 'Retail Pro',
  },
  {
    name: 'Emma Rodriguez',
    title: 'Product Manager',
    message: 'Working with Kondji was a game-changer. His full-stack expertise meant we didn\'t need multiple developers. Professional, reliable, and responsive.',
    company: 'Digital Innovations',
  },
]

const Testimonials = () => {
  return (
    <section className="page-section testimonials-section">
      <div className="section-heading">
        <p className="eyebrow">Client feedback</p>
        <h2>What clients say about working with me</h2>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((testimonial, index) => (
          <article key={index} className="testimonial-card">
            <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
            <p className="testimonial-message">"{testimonial.message}"</p>
            <div className="testimonial-author">
              <div>
                <p className="testimonial-name">{testimonial.name}</p>
                <p className="testimonial-title">{testimonial.title} at {testimonial.company}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
