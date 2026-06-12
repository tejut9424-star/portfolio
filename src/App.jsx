import React from "react";
import "./App.css";

function App() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React JS",
    "Python",
    "Data Structures",
    "Artificial Intelligence",
    "Machine Learning"
  ];

  const projects = [
    {
      title: "Attendance Management System",
      description:
        "Developed using Python and Data Structures to manage student attendance efficiently."
    },
    {
      title: "Movie Dataset Analysis",
      description:
        "Performed data analysis and visualization on movie datasets using Python."
    },
    {
      title: "Portfolio Website",
      description:
        "Personal portfolio built using React JS and modern CSS."
    }
  ];

  return (
    <div className="App">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">TEJOBHIRAM</div>

        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <header className="hero">

        <h1>ADIMULAM TEJOBHIRAM</h1>

        <p>
          B.Tech Artificial Intelligence Student | Frontend Developer |
          Python Programmer
        </p>

        <a href="#contact" className="btn">
          Contact Me
        </a>

      </header>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          I am a passionate B.Tech Artificial Intelligence student at
          KLH University. I enjoy learning Web Development,
          Data Structures, Machine Learning, and building
          real-world projects using modern technologies.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="skills-container">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section id="education" className="section">
        <h2>Education</h2>

        <div className="education-card">
          <h3>B.Tech in Artificial Intelligence</h3>

          <p>KLH University</p>

          <p>2025 - 2029</p>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="project-container">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2>Contact</h2>

        <div className="contact-card">
          <p>Email: tejobhiram@example.com</p>
          <p>Phone: +91 XXXXX XXXXX</p>
          <p>Location: Hyderabad, India</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        © 2029 ADIMULAM TEJOBHIRAM | AI Student Portfolio
      </footer>

    </div>
  );
}

export default App;