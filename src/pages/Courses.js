import React, { useState } from 'react';
import { FaPython, FaGlobe, FaMobileAlt, FaComments, FaCloud, FaPalette, FaJava, FaPenNib, FaMicrophone, FaChartBar, FaChartLine, FaRobot, FaChalkboardTeacher, FaBook, FaBriefcase, FaTrophy, FaUsers, FaClock, FaSignal } from 'react-icons/fa';

function Courses() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const courses = [
    {
      id: 1,
      title: 'Python for Data Science',
      category: 'IT Skills',
      icon: <FaPython />,
      duration: '8 weeks',
      level: 'Beginner to Intermediate',
      price: '₹9,999',
      description: 'Master Python programming with focus on data manipulation, analysis, and visualization using pandas, NumPy, and Matplotlib.',
      highlights: [
        'Python fundamentals and advanced concepts',
        'Data structures and algorithms',
        'Libraries: pandas, NumPy, Matplotlib, Seaborn',
        'Real-world data analysis projects',
        'Industry expert guidance'
      ],
      outcomes: 'Become proficient in Python and data analysis. Build real data science projects for your portfolio.'
    },
    {
      id: 2,
      title: 'Full Stack Web Development',
      category: 'IT Skills',
      icon: <FaGlobe />,
      duration: '12 weeks',
      level: 'Intermediate',
      price: '₹14,999',
      description: 'Learn to build complete web applications using HTML, CSS, JavaScript, React, and Node.js with hands-on projects.',
      highlights: [
        'Frontend: HTML, CSS, JavaScript, React',
        'Backend: Node.js, Express.js, MongoDB',
        'Database design and SQL',
        '5+ real-world projects',
        'Git and version control'
      ],
      outcomes: 'Build production-ready web applications and deploy them. Ready for junior developer roles.'
    },
    {
      id: 3,
      title: 'Digital Marketing Bootcamp',
      category: 'Digital Skills',
      icon: <FaMobileAlt />,
      duration: '6 weeks',
      level: 'Beginner',
      price: '₹7,999',
      description: 'Comprehensive digital marketing training covering SEO, SEM, social media, content marketing, and analytics.',
      highlights: [
        'SEO and SEM fundamentals',
        'Social media marketing strategy',
        'Content marketing and copywriting',
        'Google Analytics and data analysis',
        'Campaign planning and execution'
      ],
      outcomes: 'Execute complete digital marketing campaigns. Get industry-recognized certification.'
    },
    {
      id: 4,
      title: 'Business Communication & Soft Skills',
      category: 'Soft Skills',
      icon: <FaComments />,
      duration: '4 weeks',
      level: 'All Levels',
      price: '₹4,999',
      description: 'Develop essential communication, presentation, leadership, and interpersonal skills for professional success.',
      highlights: [
        'Effective communication techniques',
        'Public speaking and presentation skills',
        'Professional writing and email etiquette',
        'Leadership and team management',
        'Confidence building and personality development'
      ],
      outcomes: 'Communicate professionally and confidently. Excel in interviews and workplace interactions.'
    },
    {
      id: 5,
      title: 'AWS Cloud Computing',
      category: 'IT Skills',
      icon: <FaCloud />,
      duration: '8 weeks',
      level: 'Intermediate',
      price: '₹11,999',
      description: 'Master AWS cloud services, architecture, deployment, and management. AWS Solutions Architect certification path.',
      highlights: [
        'AWS fundamentals and core services',
        'EC2, S3, RDS, Lambda',
        'Cloud architecture and best practices',
        'Security and compliance',
        'Hands-on lab exercises'
      ],
      outcomes: 'AWS certified professional. Ready for cloud architecture and DevOps roles.'
    },
    {
      id: 6,
      title: 'UI/UX Design Mastery',
      category: 'Digital Skills',
      icon: <FaPalette />,
      duration: '10 weeks',
      level: 'Beginner',
      price: '₹10,999',
      description: 'Learn design principles, user research, wireframing, prototyping using Figma, and Adobe XD.',
      highlights: [
        'Design fundamentals and principles',
        'User research and personas',
        'Wireframing and prototyping',
        'Figma and Adobe XD mastery',
        'Portfolio project development'
      ],
      outcomes: 'Create stunning user interfaces. Build professional design portfolio.'
    },
    {
      id: 7,
      title: 'Java Programming & Spring Boot',
      category: 'IT Skills',
      icon: <FaJava />,
      duration: '10 weeks',
      level: 'Intermediate',
      price: '₹12,999',
      description: 'Advanced Java programming with Spring Boot framework for enterprise application development.',
      highlights: [
        'Java OOP concepts and design patterns',
        'Spring Boot framework',
        'RESTful API development',
        'Database integration',
        'Microservices architecture'
      ],
      outcomes: 'Build scalable enterprise applications. Ready for Java developer positions.'
    },
    {
      id: 8,
      title: 'Content Writing & SEO Optimization',
      category: 'Digital Skills',
      icon: <FaPenNib />,
      duration: '5 weeks',
      level: 'Beginner',
      price: '₹5,999',
      description: 'Master content writing for blogs, websites, and social media with SEO optimization techniques.',
      highlights: [
        'Content strategy and planning',
        'SEO-optimized writing techniques',
        'Keyword research and analysis',
        'Blog writing and copywriting',
        'Social media content creation'
      ],
      outcomes: 'Become a professional content writer. Land freelance or full-time writing jobs.'
    },
    {
      id: 9,
      title: 'Interview Preparation & Placement',
      category: 'Professional Development',
      icon: <FaMicrophone />,
      duration: '3 weeks',
      level: 'All Levels',
      price: '₹3,999',
      description: 'Intensive interview preparation with DSA, system design, and job placement assistance.',
      highlights: [
        'Data structures and algorithms',
        'Coding interview practice',
        'Behavioral interview techniques',
        'Negotiation skills',
        'Job application strategy'
      ],
      outcomes: 'Crack technical interviews. Get placed in dream companies.'
    },
    {
      id: 10,
      title: 'Project Management Professional (PMP)',
      category: 'Professional Development',
      icon: <FaChartBar />,
      duration: '8 weeks',
      level: 'Intermediate',
      price: '₹13,999',
      description: 'Prepare for PMP certification with PMBOK framework, agile, and scrum methodologies.',
      highlights: [
        'PMBOK and PMP fundamentals',
        'Project lifecycle management',
        'Agile and Scrum framework',
        'Risk management and quality',
        'PMP exam preparation'
      ],
      outcomes: 'PMP certified project manager. Lead complex projects across organizations.'
    },
    {
      id: 11,
      title: 'Advanced Excel & Data Analytics',
      category: 'Digital Skills',
      icon: <FaChartLine />,
      duration: '4 weeks',
      level: 'Beginner to Intermediate',
      price: '₹5,999',
      description: 'Master Excel for data analysis, pivot tables, dashboards, and business intelligence.',
      highlights: [
        'Advanced Excel formulas and functions',
        'Pivot tables and data analysis',
        'Dashboard creation',
        'Data visualization',
        'Business intelligence concepts'
      ],
      outcomes: 'Become an Excel expert. Perform advanced data analysis for business decisions.'
    },
    {
      id: 12,
      title: 'Machine Learning Fundamentals',
      category: 'IT Skills',
      icon: <FaRobot />,
      duration: '10 weeks',
      level: 'Intermediate',
      price: '₹15,999',
      description: 'Comprehensive machine learning training with Python, scikit-learn, and real-world projects.',
      highlights: [
        'Supervised and unsupervised learning',
        'Regression, classification, clustering',
        'Feature engineering',
        'Model evaluation and optimization',
        'Real ML projects'
      ],
      outcomes: 'Build machine learning models. Ready for ML engineer roles.'
    }
  ];

  const categories = ['all', ...new Set(courses.map(c => c.category))];

  const filteredCourses = selectedCategory === 'all'
    ? courses
    : courses.filter(c => c.category === selectedCategory);

  return (
    <main>
      <section className="hero">
        <div className="page-container">
          <h1>Our Comprehensive Course Catalog</h1>
          <p>Job-Oriented Training Programs for Career Excellence</p>
        </div>
      </section>

      <div className="page-container">
        {/* Filter Section */}
        <section>
          <h2>Browse Our Courses</h2>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '0.6rem 1.4rem',
                    borderRadius: '25px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    transition: 'all 0.3s ease',
                    backgroundColor: selectedCategory === cat ? 'var(--primary-blue)' : 'var(--medium-gray)',
                    color: selectedCategory === cat ? 'var(--white)' : 'var(--dark-gray)',
                  }}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Courses Grid */}
        <section>
          <div className="grid grid-3">
            {filteredCourses.map(course => (
              <div key={course.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem', textAlign: 'center' }}>
                  {course.icon}
                </div>
                <h3 style={{ color: 'var(--primary-blue)' }}>{course.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--accent-orange)', fontWeight: '600', marginBottom: '0.5rem' }}>
                  {course.category}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--text-light)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FaClock style={{ color: 'var(--primary-blue)' }} /> <strong>Duration:</strong> {course.duration}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FaSignal style={{ color: 'var(--primary-blue)' }} /> <strong>Level:</strong> {course.level}
                  </div>
                </div>
                <p style={{ marginBottom: '1rem', lineHeight: '1.6' }}>{course.description}</p>

                <div style={{ marginTop: 'auto' }}>
                  <div style={{ backgroundColor: 'rgba(0, 63, 135, 0.1)', padding: '0.8rem', borderRadius: '4px', marginBottom: '1rem' }}>
                    <p style={{ margin: 0, fontWeight: '700', color: 'var(--primary-blue)', fontSize: '1.2rem' }}>
                      {course.price}
                    </p>
                  </div>
                  <button className="btn btn-primary" style={{ width: '100%', marginBottom: '0.5rem' }}>
                    Enroll Now
                  </button>
                  <details style={{ width: '100%' }}>
                    <summary style={{ cursor: 'pointer', color: 'var(--primary-blue)', fontWeight: '600', padding: '0.5rem' }}>
                      View Details
                    </summary>
                    <div style={{ padding: '1rem 0.5rem', borderTop: '1px solid var(--medium-gray)', marginTop: '0.5rem' }}>
                      <p style={{ marginBottom: '0.5rem' }}><strong>What You'll Learn:</strong></p>
                      <ul style={{ marginLeft: '1.5rem', marginBottom: '1rem' }}>
                        {course.highlights.map((h, idx) => (
                          <li key={idx}>{h}</li>
                        ))}
                      </ul>
                      <p><strong>Outcomes:</strong> {course.outcomes}</p>
                    </div>
                  </details>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Course Features */}
        <section>
          <h2>What's Included in Every Course?</h2>
          <div className="grid grid-3">
            <div className="card">
              <div className="card-icon"><FaChalkboardTeacher /></div>
              <h3>Expert Instruction</h3>
              <p>Learn from industry professionals with 10-20+ years of real-world experience.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaBook /></div>
              <h3>Comprehensive Materials</h3>
              <p>Access detailed course materials, video lectures, and downloadable resources.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaBriefcase /></div>
              <h3>Real Projects</h3>
              <p>Build portfolio-worthy projects that showcase your skills to employers.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaTrophy /></div>
              <h3>Certification</h3>
              <p>Earn recognized certificates valued by top companies and industry bodies.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaUsers /></div>
              <h3>Mentorship</h3>
              <p>Get personalized support and guidance from experienced mentors.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaBriefcase /></div>
              <h3>Career Support</h3>
              <p>Placement assistance, interview prep, and career counseling included.</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section style={{ textAlign: 'center', padding: '2rem', backgroundColor: 'rgba(0, 63, 135, 0.05)', borderRadius: '8px' }}>
          <h2>Ready to Enroll?</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
            Start learning today and transform your career in just 4-12 weeks.
          </p>
          <button className="btn btn-primary" style={{ marginRight: '1rem', marginBottom: '1rem' }}>
            Explore Courses
          </button>
          <button className="btn btn-secondary">
            Free Consultation

          </button>
        </section>
      </div>
    </main>
  );
}

export default Courses;
