import { useState } from "react";

import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Mail,
  Menu,
  Smartphone,
  X,
} from "lucide-react";

import { motion } from "framer-motion";

import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openProject, setOpenProject] = useState(null);

  const skills = [
    "C",
    "C++",
    "Python",
    "JavaScript",
    "React",
    "React Native",
    "Expo",
    "Supabase",
    "Firebase",
    "SQL",
    "Git",
    "GitHub",
  ];

  const projects = [
    {
      number: "01",
      title: "Exam Archive App",

      description:
        "A mobile application for accessing previous-year university question papers, organized by batch, branch, semester and subject.",

      technologies: [
        "React Native",
        "Expo",
        "TypeScript",
        "Supabase",
        "Git",
      ],

      images: [
        "/projects/exam-archive-home.png",
        "/projects/exam-archive-batch.png",
        "/projects/exam-archive-branch.png",
        "/projects/exam-archive-semester.png",
        "/projects/exam-archive-paper.png",
      ],

      github: "https://github.com/lohakarelalit345-web",
    },

    {
      number: "02",
      title: "Smart Gram Panchayat",

      description:
        "A digital platform concept for connecting villagers with Gram Panchayat services, notices, taxes, complaints and online services.",

      technologies: [
        "React Native",
        "Expo",
        "JavaScript",
        "Supabase",
      ],

      images: [],

      github: "https://github.com/lohakarelalit345-web",
    },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setMenuOpen(false);
  };

  const toggleProject = (projectNumber) => {
    setOpenProject((current) =>
      current === projectNumber ? null : projectNumber
    );
  };

  return (
    <div className="portfolio">

      {/* ================= NAVBAR ================= */}

      <header className="navbar">
        <div
          className="logo"
          onClick={() => scrollToSection("home")}
        >
          Lalit<span>.</span>
        </div>

        <nav
          className={
            menuOpen ? "nav-links active" : "nav-links"
          }
        >
          <button onClick={() => scrollToSection("home")}>
            Home
          </button>

          <button onClick={() => scrollToSection("about")}>
            About
          </button>

          <button onClick={() => scrollToSection("skills")}>
            Skills
          </button>

          <button onClick={() => scrollToSection("projects")}>
            Projects
          </button>

          <button onClick={() => scrollToSection("contact")}>
            Contact
          </button>
        </nav>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <X size={26} />
          ) : (
            <Menu size={26} />
          )}
        </button>
      </header>


      {/* ================= HERO ================= */}

      <section
        id="home"
        className="hero section"
      >
        <motion.div
          className="hero-left"

          initial={{
            opacity: 0,
            x: -40,
          }}

          animate={{
            opacity: 1,
            x: 0,
          }}

          transition={{
            duration: 0.7,
          }}
        >
          <p className="eyebrow">
            HELLO, I'M
          </p>

          <h1>
            Lalit
            <br />
            <span>Lohakare</span>
          </h1>

          <h2>
            Computer Science Engineer
          </h2>

          <p className="hero-description">
            I build modern web and mobile applications
            with a focus on creating useful, scalable and
            user-friendly digital experiences.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-button"

              onClick={() =>
                scrollToSection("projects")
              }
            >
              View Projects
              <ArrowDown size={20} />
            </button>

            <button
              className="secondary-button"

              onClick={() =>
                scrollToSection("contact")
              }
            >
              Contact Me
              <Mail size={20} />
            </button>
          </div>


          {/* SOCIAL LINKS */}

          <div className="social-links">

            <a
              href="https://github.com/lohakarelalit345-web"
              target="_blank"
              rel="noreferrer"
            >
              <span className="social-icon">
                GH
              </span>
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/lalit-lohakare-6b43ab301/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="social-icon">
                in
              </span>
              LinkedIn
            </a>

            <a
              href="mailto:lohakarelalit345@gmail.com"
            >
              <Mail size={20} />
              Email
            </a>

          </div>
        </motion.div>


        {/* HERO PROFILE */}

        <motion.div
          className="hero-right"

          initial={{
            opacity: 0,
            x: 40,
          }}

          animate={{
            opacity: 1,
            x: 0,
          }}

          transition={{
            duration: 0.7,
          }}
        >
          <div className="profile-card">

            <div className="profile-image-wrapper">
              <img
                src="/profile.png"
                alt="Lalit Lohakare"
                className="profile-image"
              />
            </div>


            <div className="profile-code">

              <div className="code-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <pre>
{`const developer = {
  name: "Lalit Lohakare",
  role: "CSE Engineer",

  skills: [
    "React",
    "React Native",
    "Python",
    "C++"
  ],

  passion: "Building"
};`}
              </pre>

            </div>

          </div>
        </motion.div>


        <div className="scroll-indicator">
          <Code2 size={18} />
          SCROLL TO EXPLORE
        </div>

      </section>


      {/* ================= ABOUT ================= */}

      <section
        id="about"
        className="section about-section"
      >

        <div className="section-heading">

          <span>01</span>

          <p>ABOUT ME</p>

          <h2>
            Turning ideas into digital experiences.
          </h2>

        </div>


        <div className="about-content">

          <div className="about-text">

            <p>
              I am Lalit Lohakare, a Computer Science
              Engineering graduate passionate about
              software development and modern technology.
            </p>

            <p>
              I enjoy developing web and mobile
              applications and solving real-world problems
              through technology. I have worked with React,
              React Native, Expo, Python, JavaScript,
              Supabase and other development tools.
            </p>

            <p>
              My goal is to continuously improve my
              technical skills and build applications that
              are simple, useful and reliable.
            </p>

          </div>


          <div className="about-photo">

            <img
              src="/profile.png"
              alt="Lalit Lohakare"
            />

          </div>

        </div>

      </section>


      {/* ================= SKILLS ================= */}

      <section
        id="skills"
        className="section skills-section"
      >

        <div className="section-heading">

          <span>02</span>

          <p>MY SKILLS</p>

          <h2>
            Technologies I work with.
          </h2>

        </div>


        <div className="skills-grid">

          {skills.map((skill, index) => (

            <motion.div
              className="skill-card"
              key={skill}

              initial={{
                opacity: 0,
                y: 20,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              viewport={{
                once: true,
              }}

              transition={{
                delay: index * 0.04,
              }}
            >

              <Code2 size={20} />

              <span>
                {skill}
              </span>

            </motion.div>

          ))}

        </div>

      </section>


      {/* ================= PROJECTS ================= */}

      <section
        id="projects"
        className="section projects-section"
      >

        <div className="section-heading">

          <span>03</span>

          <p>MY WORK</p>

          <h2>
            Projects I've built.
          </h2>

        </div>


        <div className="projects-container">

          {projects.map((project) => {

            const isOpen =
              openProject === project.number;

            return (

              <motion.article
                className={
                  isOpen
                    ? "project-card project-open"
                    : "project-card"
                }

                key={project.title}

                initial={{
                  opacity: 0,
                  y: 40,
                }}

                whileInView={{
                  opacity: 1,
                  y: 0,
                }}

                viewport={{
                  once: true,
                }}

                transition={{
                  duration: 0.5,
                }}
              >

                <div className="project-number">
                  {project.number}
                </div>


                {/* ================= PROJECT CLICK AREA ================= */}

                <div
                  className="project-click-area"

                  onClick={() => {
                    if (project.images.length > 0) {
                      toggleProject(project.number);
                    }
                  }}
                >

                  <div className="project-info">

                    <div className="project-icon">
                      <Smartphone size={26} />
                    </div>


                    <h3>
                      {project.title}
                    </h3>


                    <p>
                      {project.description}
                    </p>


                    <div className="technology-list">

                      {project.technologies.map(
                        (tech) => (

                          <span key={tech}>
                            {tech}
                          </span>

                        )
                      )}

                    </div>


                    {/* SCREENSHOT BUTTON */}

                    {project.images.length > 0 && (

                      <button
                        className="screenshots-toggle"

                        onClick={(e) => {
                          e.stopPropagation();
                          toggleProject(project.number);
                        }}
                      >

                        {isOpen
                          ? "Hide Screenshots"
                          : "View Screenshots"
                        }

                        <ArrowDown
                          size={18}

                          className={
                            isOpen
                              ? "arrow-rotate"
                              : ""
                          }
                        />

                      </button>

                    )}

                  </div>

                </div>


                {/* ================= SCREENSHOTS ================= */}

                {isOpen &&
                  project.images.length > 0 && (

                    <motion.div
                      className="project-gallery"

                      initial={{
                        opacity: 0,
                        height: 0,
                      }}

                      animate={{
                        opacity: 1,
                        height: "auto",
                      }}

                      transition={{
                        duration: 0.35,
                      }}
                    >

                      <div className="gallery-title">

                        <span>
                          Project Screenshots
                        </span>

                        <span>
                          {project.images.length} Images
                        </span>

                      </div>


                      <div className="screenshots-grid">

                        {project.images.map(
                          (image, imageIndex) => (

                            <div
                              className="project-screenshot"
                              key={image}
                            >

                              <div className="screenshot-number">
                                Screenshot {imageIndex + 1}
                              </div>


                              <div className="screenshot-image-wrapper">

                                <img
                                  src={image}

                                  alt={`${project.title} screenshot ${
                                    imageIndex + 1
                                  }`}

                                  loading="lazy"
                                />

                              </div>

                            </div>

                          )
                        )}

                      </div>

                    </motion.div>

                  )}


                {/* ================= GITHUB ================= */}

                <div className="project-github">

                  <a
                    className="project-link"

                    href={project.github}

                    target="_blank"

                    rel="noreferrer"

                    onClick={(e) =>
                      e.stopPropagation()
                    }
                  >

                    View on GitHub

                    <ArrowUpRight size={19} />

                  </a>

                </div>

              </motion.article>

            );

          })}

        </div>

      </section>


      {/* ================= RESUME ================= */}

      <section className="resume-section">

        <div className="resume-card">

          <div>

            <p className="resume-small">
              INTERESTED IN MY PROFILE?
            </p>

            <h2>
              Let's take a look at my resume.
            </h2>

          </div>


          <a
            href="/Lalit_Resume.pdf"

            target="_blank"

            rel="noreferrer"

            className="primary-button"
          >

            View Resume

            <ExternalLink size={20} />

          </a>

        </div>

      </section>


      {/* ================= CONTACT ================= */}

      <section
        id="contact"
        className="section contact-section"
      >

        <div className="section-heading">

          <span>04</span>

          <p>GET IN TOUCH</p>

          <h2>
            Let's build something together.
          </h2>

        </div>


        <div className="contact-content">

          <p>
            Have a project idea, opportunity or simply
            want to connect? Feel free to reach out.
          </p>


          <a
            className="email-button"

            href="mailto:lohakarelalit345@gmail.com"
          >

            <Mail size={22} />

            lohakarelalit345@gmail.com

          </a>


          <div className="contact-socials">

            <a
              href="https://github.com/lohakarelalit345-web"

              target="_blank"

              rel="noreferrer"
            >
              <span className="social-icon">
                GH
              </span>
            </a>


            <a
              href="https://www.linkedin.com/in/lalit-lohakare-6b43ab301/"

              target="_blank"

              rel="noreferrer"
            >
              <span className="social-icon">
                in
              </span>
            </a>

          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer>

        <p>
          © {new Date().getFullYear()} Lalit Lohakare.
          All rights reserved.
        </p>


        <button
          onClick={() =>
            scrollToSection("home")
          }
        >

          Back to top

          <ArrowUpRight size={17} />

        </button>

      </footer>

    </div>
  );
}

export default App;