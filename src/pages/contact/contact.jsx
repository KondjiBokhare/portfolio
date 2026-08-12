import { useState } from 'react'

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/mgojloay'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('sending')
    setErrorMsg('')

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      })

      if (res.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        const data = await res.json().catch(() => ({}))
        setStatus('error')
        setErrorMsg(data.error || 'Failed to send message')
      }
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message || 'Network error')
    }
  }

  return (
    <section className="page-section contact-page">
      <div className="section-heading">
        <p className="eyebrow">Get in touch</p>
        <h1>Let's connect and explore opportunities together.</h1>
      </div>

      <div className="contact-grid">
        <div className="info-card">
          <h3>How to reach me</h3>
          <p>I'm actively looking for internship and entry-level opportunities to start my career in software development. Whether you have an opportunity or just want to discuss technology, I'd love to hear from you!</p>
          <ul className="contact-list">
            <li><strong>Email:</strong> kondajibokhare@gmail.com</li>
            <li><strong>Phone:</strong> +91 9322607806</li>
            <li><strong>Location:</strong> Pune, Maharashtra, India</li>
            <li><strong>GitHub:</strong> <a href="https://github.com/KondjiBokhare" target="_blank" rel="noopener noreferrer">github.com/KondjiBokhare</a></li>
            <li><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/kondji" target="_blank" rel="noopener noreferrer">linkedin.com/in/kondji</a></li>
          </ul>
        </div>

        <form className="info-card" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Your name *</label>
            <input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email address *</label>
            <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required />
          </div>
          <div className="form-group">
            <label htmlFor="message">Tell me about the opportunity *</label>
            <textarea id="message" name="message" rows="6" value={formData.message} onChange={handleChange} placeholder="Tell me about the role, company, or let's connect. What are you looking for?" required />
          </div>
          <button type="submit" className="button button-primary" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Send message'}
          </button>

          {status === 'success' && <p className="form-success">Thanks for reaching out! I'll get back to you within 24 hours.</p>}
          {status === 'error' && <p className="form-error">Error: {errorMsg}</p>}
        </form>
      </div>
    </section>
  )
}

export default Contact
