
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
];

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
  );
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
];

function FacultyCard({ name, subject, experience, initials }) {
  return (
    <div className="faculty-card">

      <div className="faculty-avatar">
        {initials}
      </div>

      <h3>{name}</h3>

      <p>{subject}</p>

      <span>{experience} Experience</span>

    </div>
  );
}


function App() {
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

        <button className="nav-button">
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
            <button className="primary-button">
              Explore Courses
            </button>

            <button className="secondary-button">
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

      <button className="primary-button">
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



    </div>
  )
}

export default App
