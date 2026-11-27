
import { useState } from 'react'
import './App.css'

const courses = [
  {
    id: 1,
    title: "Quantitative Aptitude",
    description: "Improve your mathematical skills and problem-solving ability.",
    duration: "8 Weeks",
    level: "Beginner"
  },
  {
    id: 2,
    title: "Logical Reasoning",
    description: "Develop logical thinking and analytical reasoning skills.",
    duration: "6 Weeks",
    level: "Intermediate"
  },
  {
    id: 3,
    title: "Verbal Ability",
    description: "Improve your English grammar, vocabulary and communication.",
    duration: "5 Weeks",
    level: "Beginner"
  }
]

function CourseCard({ title, description, duration, level }) {
  return (
    <div className="course-card">
      <div className="course-icon">📘</div>
      <span className="course-level">{level}</span>
      <h3>{title}</h3>
      <p>{description}</p>

      <div className="course-footer">
        <span>⏱ {duration}</span>
        <button>View Course</button>
      </div>
    </div>
  )
}

const faculty = [
  {
    id: 1,
    name: "Anjali Sharma",
    subject: "Quantitative Aptitude",
    experience: "8 Years",
    initials: "AS"
  },
  {
    id: 2,
    name: "Rahul Verma",
    subject: "Logical Reasoning",
    experience: "6 Years",
    initials: "RV"
  },
  {
    id: 3,
    name: "Priya Mehta",
    subject: "Verbal Ability",
    experience: "7 Years",
    initials: "PM"
  }
]

function FacultyCard({ name, subject, experience, initials }) {
  return (
    <div className="faculty-card">
      <div className="faculty-avatar">{initials}</div>
      <h3>{name}</h3>
      <p>{subject}</p>
      <span>{experience} Experience</span>
    </div>
  )
}

function App() {

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: ''
  })

  const [successMessage, setSuccessMessage] = useState('')

  // Smooth scrolling function
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth'
    })
  }

  // Update form fields
  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value
    })

    setSuccessMessage('')
  }

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()

    console.log("Enquiry Details:", formData)

    setSuccessMessage(
      "Thank you! Your enquiry has been submitted successfully."
    )

    setFormData({
      name: '',
      email: '',
      phone: '',
      course: '',
      message: ''
    })
  }

  return (
    <div className="website">

      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">
          BrightPath<span>Academy</span>
        </div>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#courses">Courses</a>
          <a href="#faculty">Faculty</a>
          <a href="#contact">Contact</a>
        </div>

        <button
          className="nav-button"
          onClick={() => scrollToSection('contact')}
        >
          Enroll Now
        </button>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">
          <p className="tagline">
            YOUR JOURNEY TO SUCCESS STARTS HERE
          </p>

          <h1>
            Learn Today,
            <span> Lead Tomorrow.</span>
          </h1>

          <p className="hero-description">
            Unlock your potential with expert guidance,
            personalized learning and courses designed
            to help you achieve your goals.
          </p>

          <div className="hero-buttons">

            <button
              className="primary-button"
              onClick={() => scrollToSection('courses')}
            >
              Explore Courses
            </button>

            <button
              className="secondary-button"
              onClick={() => scrollToSection('about')}
            >
              Learn More
            </button>

          </div>
        </div>

        <div className="hero-card">
          <div className="book-icon">📚</div>
          <h2>Build Your Future</h2>
          <p>Knowledge is your greatest investment.</p>

          <div className="stats">
            <div>
              <strong>20+</strong>
              <small>Courses</small>
            </div>

            <div>
              <strong>15+</strong>
              <small>Expert Faculty</small>
            </div>
          </div>
        </div>

      </section>

      {/* Courses Section */}
      <section className="courses-section" id="courses">

        <div className="section-heading">
          <p>OUR PROGRAMS</p>
          <h2>Explore Our Courses</h2>
          <span>
            Choose the right learning path to achieve your goals.
          </span>
        </div>

        <div className="courses-container">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              title={course.title}
              description={course.description}
              duration={course.duration}
              level={course.level}
            />
          ))}
        </div>

      </section>

      {/* About Us Section */}
      <section className="about-section" id="about">

        <div className="about-content">

          <div className="about-text">
            <p className="about-tagline">ABOUT OUR INSTITUTE</p>

            <h2>
              Empowering Students
              <span> For A Better Future</span>
            </h2>

            <p>
              BrightPath Academy is dedicated to helping
              students achieve their academic and career goals
              through quality education, expert guidance
              and personalized learning experiences.
            </p>

            <p>
              We believe every student has the potential
              to succeed when provided with the right
              knowledge, guidance and opportunities.
            </p>

            <button
              className="primary-button"
              onClick={() => scrollToSection('about')}
            >
              Know More About Us
            </button>
          </div>

          <div className="about-highlights">

            <div className="highlight-card">
              <h3>01</h3>
              <h4>Our Mission</h4>
              <p>
                To provide quality education and help
                students build strong foundations.
              </p>
            </div>

            <div className="highlight-card">
              <h3>02</h3>
              <h4>Our Vision</h4>
              <p>
                To create confident learners who achieve
                their academic and professional goals.
              </p>
            </div>

            <div className="highlight-card">
              <h3>03</h3>
              <h4>Our Commitment</h4>
              <p>
                To offer personalized guidance and
                continuous learning support.
              </p>
            </div>

          </div>
        </div>

      </section>

      {/* Faculty Section */}
      <section className="faculty-section" id="faculty">

        <div className="section-heading">
          <p>MEET OUR TEAM</p>
          <h2>Learn From Expert Faculty</h2>
          <span>
            Experienced mentors dedicated to your success.
          </span>
        </div>

        <div className="faculty-container">
          {faculty.map((teacher) => (
            <FacultyCard
              key={teacher.id}
              name={teacher.name}
              subject={teacher.subject}
              experience={teacher.experience}
              initials={teacher.initials}
            />
          ))}
        </div>

      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">

        <div className="section-heading">
          <p>CONTACT US</p>
          <h2>Get in Touch</h2>
          <span>Have questions? We'd love to hear from you.</span>
        </div>

        <div className="contact-container">

          <div className="contact-info">
            <h3>Let's Start Your Learning Journey</h3>

            <p>
              Contact us to learn more about our courses
              and programs.
            </p>

            <p>
              <strong>Email:</strong> info@brightpathacademy.com
            </p>

            <p>
              <strong>Phone:</strong> +91 98765 43210
            </p>

            <p>
              <strong>Address:</strong> Pune, Maharashtra
            </p>
          </div>

          <div className="contact-form">
            <h3>Send an Enquiry</h3>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                type="tel"
                name="phone"
                placeholder="Your Phone Number"
                value={formData.phone}
                onChange={handleChange}
                pattern="[0-9]{10}"
                title="Please enter a valid 10-digit phone number"
                required
              />

              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select a Course</option>
                <option value="Quantitative Aptitude">
                  Quantitative Aptitude
                </option>
                <option value="Logical Reasoning">
                  Logical Reasoning
                </option>
                <option value="Verbal Ability">
                  Verbal Ability
                </option>
              </select>

              <textarea
                name="message"
                placeholder="Your Message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
              />

              <button type="submit">
                Submit Enquiry
              </button>

              {successMessage && (
                <p className="success-message">
                  {successMessage}
                </p>
              )}

            </form>
          </div>

        </div>

      </section>

      {/* Footer Section */}
      <footer className="footer">

        <div className="footer-container">

          <div className="footer-about">
            <h2>BrightPath<span>Academy</span></h2>

            <p>
              Empowering students with quality education,
              expert guidance and personalized learning
              to build a brighter future.
            </p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#courses">Our Courses</a>
            <a href="#faculty">Our Faculty</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-contact">
            <h3>Contact Us</h3>
            <p>info@brightpathacademy.com</p>
            <p>+91 98765 43210</p>
            <p>Pune, Maharashtra</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © 2026 BrightPath Academy. All Rights Reserved.
          </p>
        </div>

      </footer>

    </div>
  )
}

export default App
