import React from 'react';
import { Link } from 'react-router-dom';
import { FaBookOpen, FaBriefcase, FaRocket, FaBullseye, FaEye, FaChalkboardTeacher, FaBook, FaTrophy, FaHandshake, FaChartLine } from 'react-icons/fa';

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="page-container">
          <h1>Transform Your Career with Expert Training</h1>
          <p>Unlock your potential with job-oriented skills and professional development programs</p>
          <div style={{ fontSize: '2rem', margin: '1.5rem 0', display: 'flex', gap: '2rem', justifyContent: 'center' }}>
            <FaBookOpen /> <FaBriefcase /> <FaRocket />
          </div>
          <Link to="/courses" className="cta-button">Explore Our Courses</Link>
        </div>
      </section>

      <div className="page-container">
        {/* Mission & Vision */}
        <section>
          <h2>Our Mission & Vision</h2>
          <div className="grid grid-2">
            <div className="card">
              <div className="card-icon"><FaBullseye /></div>
              <h3>Our Mission</h3>
              <p>
                To transform ambitious learners into industry-ready professionals by delivering practical skills, innovative learning experiences, and knowledge aligned with real-world demands.
              </p>
            </div>
            <div className="card">
              <div className="card-icon"><FaEye /></div>
              <h3>Our Vision</h3>
              <p>
                To be a leading hub of transformative learning that empowers individuals to become skilled, confident, and innovative professionals ready to thrive in a dynamic global workforce.
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section>
          <h2>Why Choose EduNova?</h2>
          <div className="grid grid-3">
            <div className="card">
              <div className="card-icon"><FaBriefcase /></div>
              <h3>Industry-Aligned Curriculum</h3>
              <p>Our courses are designed in collaboration with industry experts to ensure they meet real-world job requirements and market demands.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaChalkboardTeacher /></div>
              <h3>Expert Trainers</h3>
              <p>Learn from experienced professionals with years of industry experience who bring practical insights and real-world examples to their training.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaBook /></div>
              <h3>Comprehensive Learning</h3>
              <p>Combines theoretical knowledge with hands-on practice, projects, and case studies to ensure complete understanding and skill development.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaTrophy /></div>
              <h3>Certification Programs</h3>
              <p>Receive recognized certificates that enhance your resume and validate your expertise in the eyes of potential employers.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaHandshake /></div>
              <h3>Career Support</h3>
              <p>Get guidance from career counselors, interview preparation, and job placement assistance to kickstart your new career path.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaChartLine /></div>
              <h3>Proven Track Record</h3>
              <p>Thousands of successful students placed in top companies with significant salary increments and career growth.</p>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="mt-3 mb-3">
          <h2>Our Impact</h2>
          <div className="grid grid-3">
            <div className="feature-box" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', color: 'var(--accent-orange)', marginBottom: '0.5rem' }}>10,000+</div>
              <strong>Students Trained</strong>
              <p style={{ marginTop: '0.5rem', marginBottom: 0 , textAlign: 'center' }}>Across all our programs</p>
            </div>
            <div className="feature-box" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', color: 'var(--accent-teal)', marginBottom: '0.5rem' }}>95%</div>
              <strong>Placement Rate</strong>
              <p style={{ marginTop: '0.5rem', marginBottom: 0, textAlign: 'center' }}>Successfully employed after graduation</p>
            </div>
            <div className="feature-box" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', color: 'var(--primary-blue)', marginBottom: '0.5rem' }}>50+</div>
              <strong>Expert Trainers</strong>
              <p style={{ marginTop: '0.5rem', marginBottom: 0, textAlign: 'center' }}>With years of industry experience</p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section style={{ textAlign: 'center', padding: '2rem', backgroundColor: 'rgba(0, 63, 135, 0.05)', borderRadius: '8px', marginTop: '3rem' }}>
          <h2>Ready to Start Your Journey?</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
            Join thousands of successful students who have transformed their careers with our training programs.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/courses" className="btn btn-primary">Explore Courses</Link>
            <Link to="/contact" className="btn btn-secondary">Get in Touch</Link>
          </div>
        </section>

        {/* Testimonials */}
        <section>
          <h2>What Our Students Say</h2>
          <div className="grid grid-2">
            <div className="testimonial">
              <p>"EduNova completely transformed my career. The practical training and expert guidance helped me land my dream job within 3 months. Highly recommended!"</p>
              <div className="testimonial-author">- Priya Singh, IT Professional</div>
            </div>
            <div className="testimonial">
              <p>"The instructors are incredibly knowledgeable and supportive. The curriculum is up-to-date with industry standards. Worth every investment!"</p>
              <div className="testimonial-author">- Amit Kumar, Digital Marketing Manager</div>
            </div>
            <div className="testimonial">
              <p>"Great career guidance and placement assistance. I got multiple job offers after completing my course. Thank you EduNova!"</p>
              <div className="testimonial-author">- Sarah Patel, UX Designer</div>
            </div>
            <div className="testimonial">
              <p>"The soft skills training alongside technical training made a huge difference. I'm now confidently handling team leadership roles."</p>
              <div className="testimonial-author">- Rajesh Verma, Team Lead</div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Home;
