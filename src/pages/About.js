import React from 'react';
import { Link } from 'react-router-dom';
import { FaUsers, FaGlobe, FaLightbulb, FaTrophy, FaBullseye, FaEye, FaGraduationCap, FaHandshake, FaRocket, FaUserTie, FaChalkboardTeacher } from 'react-icons/fa';

function About() {
  return (
    <main>
      <section className="hero">
        <div className="page-container">
          <h1>About EduNova Training Foundation</h1>
          <p>Empowering Learners, Shaping Futures</p>
          <div style={{ fontSize: '2rem', margin: '1.5rem 0', display: 'flex', gap: '2rem', justifyContent: 'center' }}>
            <FaUsers /> <FaGlobe /> <FaLightbulb /> <FaTrophy />
          </div>
        </div>
      </section>

      <div className="page-container">
        {/* Organization Overview */}
        <section>
          <h2>Who We Are</h2>
          <div className="grid grid-2">
            <div>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                <strong>EduNova Training Foundation</strong> is a future-focused learning institute dedicated to transforming careers and empowering individuals with practical, industry-aligned skills. We bridge the gap between education and employment by providing comprehensive training programs that prepare students for real-world challenges.
              </p>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                Founded with the vision to revolutionize skill development, we have been consistently delivering quality education and professional growth opportunities to thousands of students, job-seekers, and working professionals.
              </p>
            </div>
            <div className="card">
              <h3>Quick Facts</h3>
              <ul style={{ color: 'var(--text-light)', lineHeight: '2' }}>
                <li>✓ <strong>Established:</strong> 2018</li>
                <li>✓ <strong>Students Trained:</strong> 10,000+</li>
                <li>✓ <strong>Success Rate:</strong> 95%+</li>
                <li>✓ <strong>Courses Offered:</strong> 30+</li>
                <li>✓ <strong>Industry Partners:</strong> 100+</li>
                <li>✓ <strong>Recognized Certifications:</strong> 25+</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section>
          <h2>Our Mission & Vision</h2>
          <div className="grid grid-2">
            <div className="feature-box">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaBullseye /> Our Mission</h3>
              <p style={{ marginTop: '1rem', lineHeight: '1.8' }}>
                To empower learners with practical skills and industry-aligned knowledge that helps them accelerate their careers, achieve financial independence, and contribute meaningfully to society. We believe in making quality education accessible to everyone.
              </p>
            </div>
            <div className="feature-box">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaEye /> Our Vision</h3>
              <p style={{ marginTop: '1rem', lineHeight: '1.8' }}>
                To become a trusted skill development institute recognized globally for shaping the next generation of confident, competent, and compassionate professionals who excel in their careers and lead the industry forward with innovation and excellence.
              </p>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section>
          <h2>Our Core Values</h2>
          <div className="grid grid-3">
            <div className="card">
              <div className="card-icon"><FaGraduationCap /></div>
              <h3>Excellence in Education</h3>
              <p>We maintain the highest standards of quality in curriculum design, instruction, and student outcomes through continuous improvement and innovation.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaHandshake /></div>
              <h3>Student-Centric Approach</h3>
              <p>Every decision we make is centered around student success, growth, and long-term career development with personalized attention and support.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaLightbulb /></div>
              <h3>Innovation & Relevance</h3>
              <p>We constantly update our curriculum to reflect industry trends, emerging technologies, and market demands to keep our students ahead of the curve.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaTrophy /></div>
              <h3>Integrity & Trust</h3>
              <p>We operate with absolute transparency, honesty, and accountability, building trust with our students, partners, and community through ethical practices.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaGlobe /></div>
              <h3>Social Responsibility</h3>
              <p>We believe in giving back to the community through scholarships, mentorship programs, and initiatives that promote inclusive education across all segments.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaRocket /></div>
              <h3>Empowerment</h3>
              <p>Our ultimate goal is to empower every learner with confidence, skills, and opportunities to achieve their dreams and create positive impact.</p>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section>
          <h2>Why Choose EduNova?</h2>
          <div className="grid grid-2">
            <div className="feature-box">
              <h3>✓ Industry-Expert Instructors</h3>
              <p>
                Our trainers are seasoned professionals with 10-20+ years of industry experience who bring real-world insights, case studies, and proven strategies into the classroom.
              </p>
            </div>
            <div className="feature-box">
              <h3>✓ Updated Curriculum</h3>
              <p>
                Regularly reviewed and updated curriculum aligned with current industry standards, emerging technologies, and market requirements to ensure maximum relevance.
              </p>
            </div>
            <div className="feature-box">
              <h3>✓ Practical Hands-On Training</h3>
              <p>
                Beyond theory, our programs emphasize real-world projects, simulations, and practical assignments that build confidence and job-ready skills.
              </p>
            </div>
            <div className="feature-box">
              <h3>✓ Recognized Certifications</h3>
              <p>
                Our certificates are recognized by leading companies and industry bodies, significantly enhancing your resume and employment prospects.
              </p>
            </div>
            <div className="feature-box">
              <h3>✓ Comprehensive Career Support</h3>
              <p>
                Dedicated career counseling, interview preparation, resume building, and active job placement assistance throughout your career journey.
              </p>
            </div>
            <div className="feature-box">
              <h3>✓ Flexible Learning Options</h3>
              <p>
                Choose from full-time intensive programs, part-time courses, weekend batches, and online learning options to fit your schedule and lifestyle.
              </p>
            </div>
            <div className="feature-box">
              <h3>✓ Strong Alumni Network</h3>
              <p>
                Access our extensive alumni network of 10,000+ professionals across top companies for mentorship, networking, and career opportunities.
              </p>
            </div>
            <div className="feature-box">
              <h3>✓ Affordable & Transparent Pricing</h3>
              <p>
                Competitive pricing with flexible payment options, scholarships, and EMI facilities to make quality education accessible to all.
              </p>
            </div>
          </div>
        </section>

        {/* Team/Leadership */}
        <section>
          <h2>Our Experienced Team</h2>
          <p style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '1.1rem' }}>
            Our team consists of seasoned professionals, educators, and industry experts dedicated to your success.
          </p>
          <div className="grid grid-3">
            <div className="card">
              <div className="card-icon"><FaUserTie /></div>
              <h3>Dr. Rajesh Kumar</h3>
              <p style={{ fontStyle: 'italic', color: 'var(--accent-orange)', marginBottom: '0.5rem' , textAlign: 'center' }}>Founder & CEO</p>
              <p>
                20+ years in IT industry. Led major digital transformations at Fortune 500 companies. Passionate about skill development and education.
              </p>
            </div>
            <div className="card">
              <div className="card-icon"><FaUserTie /></div>
              <h3>Priya Sharma</h3>
              <p style={{ fontStyle: 'italic', color: 'var(--accent-orange)', marginBottom: '0.5rem' , textAlign: 'center' }}>Head of Curriculum</p>
              <p>
                Educational expert with 15+ years experience. Designed curricula for 30+ programs. Strong focus on industry alignment and practical learning.
              </p>
            </div>
            <div className="card">
              <div className="card-icon"><FaChalkboardTeacher /></div>
              <h3>Amit Patel</h3>
              <p style={{ fontStyle: 'italic', color: 'var(--accent-orange)', marginBottom: '0.5rem' , textAlign: 'center' }}>Head of Training</p>
              <p>
                Former Tech Lead with 18 years industry experience. Trained 5,000+ professionals. Known for innovative teaching methodologies.
              </p>
            </div>
          </div>
        </section>

        {/* Achievements */}
<section>
  <h2 style={{ textAlign: "center" }}>Our Achievements</h2>

  <ul className="achievements-list">
    <li><strong>10,000+ Students Trained</strong> across all programs with 95%+ success rate</li>
    <li><strong>Partnerships with 100+ Companies</strong> including Fortune 500 enterprises</li>
    <li><strong>30+ Certified Programs</strong> recognized by major industry bodies</li>
    <li><strong>Average Salary Hike of 40-50%</strong> for our graduates in placements</li>
    <li><strong>Best Training Institute Award</strong> from National Education Forum (2023)</li>
    <li><strong>ISO 9001:2015 Certified</strong> for quality management and continuous improvement</li>
    <li><strong>Telecom Regulatory Authority</strong> recognized courses and certifications</li>
    <li><strong>Featured in Top 10 Resume Builders</strong> by leading job portals</li>
  </ul>
</section>

        {/* Call to Action */}
        <section style={{ textAlign: 'center', padding: '2rem', backgroundColor: 'rgba(0, 63, 135, 0.05)', borderRadius: '8px' }}>
          <h2>Join Our Community of Successful Learners</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
            Start your journey towards career excellence with EduNova today.
          </p>
          <Link to="/contact" className="btn btn-primary">Get in Touch</Link>
        </section>
      </div>
    </main>
  );
}

export default About;
