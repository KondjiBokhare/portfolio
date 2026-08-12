import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/header/header'
import Home from './pages/home/home'
import About from './pages/about/about'
import Experience from './pages/experience/experience'
import Projects from './pages/projects/projects'
import Skills from './pages/skills/skills'
import Contact from './pages/contact/contact'

function App() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('portfolio-theme')

    if (savedTheme) {
      return savedTheme
    }

    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="app-shell">
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main className="page-content">
        <section id="home">
          <Home />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="experience">
          <Experience />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="skills">
          <Skills />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-content">
          <p>&copy; 2026 Kondji.dev. Full-stack software developer passionate about building scalable solutions.</p>
          <div className="social-links">
            <a href="https://github.com/KondjiBokhare" target="_blank" rel="noopener noreferrer" aria-label="GitHub">GitHub</a>
            <a href="http://www.linkedin.com/in/kondji" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">LinkedIn</a>
           </div>
        </div>
      </footer>
    </div>
  )
}

export default App
