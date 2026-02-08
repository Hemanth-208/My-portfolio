import { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './index.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [typingText, setTypingText] = useState('');
  const [showScroll, setShowScroll] = useState(false);
  const [filter, setFilter] = useState('All');
  const [scrollWidth, setScrollWidth] = useState(0);
  const form = useRef();
  const fullText = "Nadigoti Hemanth Babu";

  // Typing Animation
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypingText(fullText.slice(0, index + 1));
      index++;
      if (index > fullText.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // Mouse Follower Effect
  useEffect(() => {
    const follower = document.createElement('div');
    follower.style.width = '20px';
    follower.style.height = '20px';
    follower.style.borderRadius = '50%';
    follower.style.background = 'rgba(255, 255, 255, 0.1)';
    follower.style.position = 'fixed';
    follower.style.pointerEvents = 'none';
    follower.style.zIndex = '9999';
    follower.style.transition = 'transform 0.2s ease';
    follower.style.transform = 'translate(-50%, -50%)';
    document.body.appendChild(follower);

    const handleMouseMove = (e) => {
      follower.style.left = e.clientX + 'px';
      follower.style.top = e.clientY + 'px';
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      if (document.body.contains(follower)) {
        document.body.removeChild(follower);
      }
    };
  }, []);

  // Scroll Spy & Intersection Observer
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      let current = '';
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute('id');
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.id === 'skills') {
              const bars = document.querySelectorAll('.progress-fill');
              bars.forEach((bar) => {
                bar.style.width = bar.getAttribute('data-progress') + '%';
              });
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll Progress Bar Logic
  useEffect(() => {
    const handleScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      setScrollWidth(scrollPercent);
    };
    window.addEventListener('scroll', handleScrollProgress);
    return () => window.removeEventListener('scroll', handleScrollProgress);
  }, []);

  // Back to Top Logic
  useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.scrollY > 400){
        setShowScroll(true)
      } else if (showScroll && window.scrollY <= 400){
        setShowScroll(false)
      }
    };
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, [showScroll]);

  const scrollTop = () => window.scrollTo({top: 0, behavior: 'smooth'});

  // Email Send Function
  const sendEmail = (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('.submit-btn');
    btn.textContent = 'Sending...';

    emailjs.sendForm('Hemanth_1025', 'qg6zhoh', form.current, 'M71KEcLOVJ4odoNAH')
      .then(() => {
        btn.textContent = 'Sent! ✓';
        alert(`Thank you! Your message has been received.`);
        setTimeout(() => {
          btn.textContent = 'Send Message';
          e.target.reset();
        }, 2000);
      })
      .catch((error) => {
        console.error('FAILED...', error);
        alert('Message failed to send. Please check your EmailJS Service ID, Template ID, and Public Key in App.jsx.');
        btn.textContent = 'Send Message';
      });
  };

  // Project Data
  const projects = [
    { title: 'Employee CRUD Application', desc: 'Full-stack web app for managing records.', tags: ['Java', 'JDBC', 'MySQL'], img: 'Employee+App', source: 'https://github.com/Hemanth-208/Employee-CRUD-Application' },
    { title: 'User Management App', desc: 'Spring Boot app with RESTful APIs.', tags: ['Spring Boot', 'REST API', 'PostgreSQL'], img: 'User+Mgmt', source: 'https://github.com/Hemanth-208/User-Management-App' },
    { title: 'Portfolio Website', desc: 'Interactive and responsive portfolio.', tags: ['HTML', 'CSS', 'JavaScript'], img: 'Portfolio', source: 'https://github.com/Hemanth-208/Portfolio-Website' },
    { title: 'AI Meal Planner', desc: 'Intelligent meal planning with AI.', tags: ['Python', 'AI/ML', 'React'], img: 'Meal+Planner', source: 'https://github.com/Hemanth-208/AI-Meal-Planner' },
    { title: 'LinkedIn Recruitment Analyzer', desc: 'Analyze recruitment trends.', tags: ['Python', 'Data Analysis', 'Web'], img: 'LinkedIn+Analyzer', source: 'https://github.com/Hemanth-208/LinkedIn-Recruitment-Analyzer' },
    { title: 'GitHub Project A', desc: 'A cool project from my GitHub.', tags: ['Tech Stack', 'Language'], img: 'GitHub+Project', source: 'https://github.com/Hemanth-208' },
    { title: 'GitHub Project B', desc: 'Another innovative project.', tags: ['Framework', 'Tool'], img: 'GitHub+Code', source: 'https://github.com/Hemanth-208' }
  ];

  // Filter Logic
  const uniqueTags = ['All', ...new Set(projects.flatMap(project => project.tags))];
  const filteredProjects = filter === 'All' ? projects : projects.filter(project => project.tags.includes(filter));

  // Tech Stack for Marquee
  const techStack = [
    { name: 'Java', icon: 'fab fa-java' },
    { name: 'Spring Boot', icon: 'fas fa-leaf' },
    { name: 'React', icon: 'fab fa-react' },
    { name: 'JavaScript', icon: 'fab fa-js' },
    { name: 'Python', icon: 'fab fa-python' },
    { name: 'MySQL', icon: 'fas fa-database' },
    { name: 'Git', icon: 'fab fa-git-alt' },
    { name: 'Docker', icon: 'fab fa-docker' },
    { name: 'Node.js', icon: 'fab fa-node' },
    { name: 'HTML5', icon: 'fab fa-html5' },
    { name: 'CSS3', icon: 'fab fa-css3-alt' },
  ];

  // Experience Data
  const experience = [
    {
      date: '2023',
      title: 'Full Stack Development Intern',
      company: 'Tech Company Name',
      desc: 'Worked on enterprise web applications using Java Spring Boot and React. Optimized database queries and improved API response times.'
    },
    {
      date: '2022 - Present',
      title: 'B.Tech in Computer Science',
      company: 'Your University',
      desc: 'Pursuing undergraduate degree with a focus on Software Engineering and AI. Built multiple full-stack projects.'
    }
  ];

  return (
    <div className="App">
      <div className="glow-bg"></div>
      <div className="scroll-progress" style={{ width: `${scrollWidth}%` }}></div>

      {/* Navigation */}
      <nav id="navbar">
        <ul>
          {['home', 'about', 'experience', 'skills', 'projects', 'testimonials', 'blog', 'contact'].map((item) => (
            <li key={item}>
              <a 
                href={`#${item}`} 
                className={activeSection === item ? 'active' : ''}
              >
                <span className="text">{item.charAt(0).toUpperCase() + item.slice(1)}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Hello, I'm <span className="typing-text">{typingText}</span></h1>
          <p className="tagline">Computer Science Student | Developer | Innovator</p>
          <div className="btn-group">
            <a href="#contact" className="cta-button">Get In Touch</a>
            <a href="/resume.pdf" download className="btn-outline">Download Resume</a>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="fade-in">
        <h2>About Me</h2>
        <div className="about-content">
          <div className="profile-image">
            <img src="/image.png" alt="Profile" onError={(e) => e.target.src = 'https://placehold.co/350x350/1a1a1a/00f2ff?text=Hemanth'} />
          </div>
          <div className="about-text">
            <p>I’m Nadigoti Hemanth Babu, a Computer Science undergraduate passionate about building meaningful digital experiences.</p>
            <p>I specialize in web development and enjoy transforming complex problems into simple, elegant solutions.</p>
            <p>My technical journey has equipped me with a robust understanding of full-stack development, from crafting responsive user interfaces to architecting scalable backend systems.</p>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="fade-in">
        <h2>Experience & Education</h2>
        <div className="timeline-container">
          {experience.map((item, index) => (
            <div className="timeline-item" key={index}>
              <span className="timeline-date">{item.date}</span>
              <h3>{item.title}</h3>
              <h4 style={{ color: 'var(--text-sec)', fontSize: '0.95rem', marginBottom: '0.5rem', fontWeight: '400' }}>{item.company}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="fade-in">
        <h2>My Skills</h2>

        <div className="marquee-container">
          <div className="marquee-content">
            {[...techStack, ...techStack].map((tech, index) => (
              <div className="marquee-item" key={index}>
                <i className={tech.icon}></i>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="skills-grid">
          {[
            { title: 'Frontend Development', desc: 'HTML, CSS, JavaScript', progress: 85 },
            { title: 'Backend Development', desc: 'Java, Spring Boot, Node.js', progress: 80 },
            { title: 'Database', desc: 'MySQL, PostgreSQL, MongoDB', progress: 75 },
            { title: 'Tools & Technologies', desc: 'Git, Docker, VS Code', progress: 70 }
          ].map((skill, index) => (
            <div className="skill-card" key={index}>
              <h3>{skill.title}</h3>
              <p>{skill.desc}</p>
              <div className="progress-bar">
                <div className="progress-fill" data-progress={skill.progress}></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="fade-in">
        <h2>My Projects</h2>
        
        <div className="filter-buttons">
          {uniqueTags.slice(0, 8).map(tag => (
            <button 
              key={tag} 
              className={`filter-btn ${filter === tag ? 'active' : ''}`}
              onClick={() => setFilter(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-image">
                <img src={`https://placehold.co/600x400/1a1a1a/00f2ff?text=${project.img}`} alt={project.title} />
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="project-tags">
                  {project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
                </div>
                <div className="project-links">
                  <a href="#" className="btn-link btn-demo">Live Demo</a>
                  <a href={project.source} target="_blank" rel="noopener noreferrer" className="btn-link btn-code">Source Code</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="fade-in">
        <h2>Testimonials</h2>
        <div className="skills-grid">
          <div className="testimonial-card">
            <div className="quote-icon">❝</div>
            <p>"Hemanth is a dedicated developer with a knack for solving complex backend problems."</p>
            <h4 style={{ marginTop: '1rem', color: '#667eea' }}>- Dr. Sai Sudha Gade, Professor</h4>
          </div>
          <div className="testimonial-card">
            <div className="quote-icon">❝</div>
            <p>"The LinkedIn Analysis project provides valuable insights for students."</p>
            <h4 style={{ marginTop: '1rem', color: '#667eea' }}>- Dr. Shahin Fatima, Professor</h4>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="fade-in">
        <h2>Latest Articles</h2>
        <div className="projects-grid">
          <div className="blog-card">
            <div className="blog-image" style={{ backgroundImage: 'linear-gradient(135deg, #667eea, #764ba2)' }}></div>
            <h3>Building Scalable APIs with Spring Boot</h3>
            <p>A deep dive into creating RESTful services.</p>
            <a href="#" className="btn-link btn-code" style={{ marginTop: '0.5rem' }}>Read Article</a>
          </div>
          <div className="blog-card">
            <div className="blog-image" style={{ backgroundImage: 'linear-gradient(135deg, #f093fb, #f5576c)' }}></div>
            <h3>Integrating AI into Web Apps</h3>
            <p>How I used Python and React to build an intelligent meal planner.</p>
            <a href="#" className="btn-link btn-code" style={{ marginTop: '0.5rem' }}>Read Article</a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="fade-in">
        <h2>Get In Touch</h2>
        <div className="contact-content">
          <form className="contact-form" ref={form} onSubmit={sendEmail}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required></textarea>
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="social-links">
          <a href="https://github.com/Hemanth-208" target="_blank" rel="noopener noreferrer" title="GitHub"><i className="fab fa-github"></i></a>
          <a href="https://www.linkedin.com/in/nadigoti-hemanth-babu-011733384/" target="_blank" rel="noopener noreferrer" title="LinkedIn"><i className="fab fa-linkedin"></i></a>
          <a href="mailto:hemantbabunadigoti@gmail.com" title="Email"><i className="fas fa-envelope"></i></a>
        </div>
        <p>&copy; {new Date().getFullYear()} Nadigoti Hemanth Babu. All rights reserved.</p>
      </footer>

      <button className={`back-to-top ${showScroll ? 'visible' : ''}`} onClick={scrollTop}>
        <i className="fas fa-arrow-up"></i>
      </button>
    </div>
  );
}

export default App;
