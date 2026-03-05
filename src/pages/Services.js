import React from 'react';
import { Link } from 'react-router-dom';
import { FaGraduationCap, FaBriefcase, FaRocket, FaBullseye, FaBoxOpen, FaBuilding, FaBook, FaTools, FaVideo, FaBookOpen, FaTrophy, FaUsers, FaClock, FaUniversity, FaLaptop, FaSyncAlt } from 'react-icons/fa';

function Services() {
  return (
    <main>
      <section className="hero">
        <div className="page-container">
          <h1>Our Comprehensive Training Services</h1>
          <p>Customized Learning Solutions for Every Career Goal</p>
          <div style={{ fontSize: '2rem', margin: '1.5rem 0', display: 'flex', gap: '2rem', justifyContent: 'center' }}>
            <FaGraduationCap /> <FaBriefcase /> <FaRocket /> <FaBullseye />
          </div>
        </div>
      </section>


      <div className="page-container">
        {/* Services Overview */}
        <section>
          <h2>Training Programs & Services</h2>
          <p style={{ textAlign: 'center', fontSize: '1.05rem', marginBottom: '2rem' }}>
            At EduNova, we offer a diverse range of services tailored to meet the unique needs of students, professionals, and organizations.
          </p>

          <div className="grid grid-2">
            <div className="card">
              <div className="card-icon"><FaGraduationCap /></div>
              <h3>Individual Courses</h3>
              <p>
                Comprehensive standalone courses designed for individuals looking to develop specific skills. Choose from 30+ courses in IT, digital marketing, soft skills, and professional development.
              </p>
              <ul style={{ marginTop: '1rem', textAlign: 'left' }}>
                <li>Full-time intensive programs</li>
                <li>Part-time flexible schedules</li>
                <li>Weekday and weekend batches</li>
                <li>Online and classroom modes</li>
              </ul>
            </div>

            <div className="card">
              <div className="card-icon"><FaBoxOpen /></div>
              <h3>Bootcamp Programs</h3>
              <p>
                Intensive bootcamp programs designed to prepare you for job readiness in 4-12 weeks. Perfect for career changers and job-seekers looking for quick skill acquisition.
              </p>
              <ul style={{ marginTop: '1rem' , textAlign: 'left' }}>
                <li>Full-stack development bootcamp</li>
                <li>Data science accelerator</li>
                <li>Digital marketing intensive</li>
                <li>Career transition program</li>
              </ul>
            </div>

            <div className="card">
              <div className="card-icon"><FaBuilding /></div>
              <h3>Corporate Training</h3>
              <p>
                Customized training solutions for organizations and teams. Upskill your workforce with tailored programs designed for specific business needs and team objectives.
              </p>
              <ul style={{ marginTop: '1rem' , textAlign: 'left' }}>
                <li>On-site team training</li>
                <li>Department-specific courses</li>
                <li>Leadership development</li>
                <li>Digital transformation programs</li>
              </ul>
            </div>

            <div className="card" textAlign>
              <div className="card-icon"><FaBullseye /></div>
              <h3>Certification Programs</h3>
              <p>
                Industry-recognized certification courses aligned with global standards. Prepare for AWS, Google, Microsoft, and other major certifications.
              </p>
              <ul style={{ marginTop: '1rem' , textAlign: 'left' }}>
                <li>AWS Solutions Architect</li>
                <li>Google Analytics Certification</li>
                <li>Microsoft Azure Fundamentals</li>
                <li>PMP Certification</li>
              </ul>
            </div>
          </div>
        </section>

        

        {/* Detailed Services */}
        <section>
          <h2>Core Services in Detail</h2>

          <div style={{ marginTop: '2rem' }}>
            <div className="feature-box">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaBook /> Expert-Led Instruction</h3>
              <p style={{ marginTop: '1rem' , textAlign: 'left' }}>
                Our courses are taught by industry experts, professionals, and thought leaders with 10-20+ years of real-world experience. They bring practical insights, case studies, and proven methodologies to every session.
              </p>
            </div>

            <div className="feature-box">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaTools /> Hands-On Project Work</h3>
              <p style={{ marginTop: '1rem' , textAlign: 'left' }}>
                Move beyond theory with practical, real-world projects. Build portfolio-worthy applications, campaigns, and solutions that demonstrate your capabilities to employers and clients. Every project is reviewed by mentors.
              </p>
            </div>

            <div className="feature-box">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaBriefcase /> Career Counseling & Placement</h3>
              <p style={{ marginTop: '1rem' , textAlign: 'left' }}>
                Receive personalized career guidance from experienced counselors. Get help with resume building, interview preparation, salary negotiation, and job placement assistance. Our 95% placement rate speaks for itself.
              </p>
            </div>

            <div className="feature-box">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaVideo /> Live Interactive Sessions</h3>
              <p style={{ marginTop: '1rem' , textAlign: 'left' }}>
                Participate in live, interactive training sessions with Q&A opportunities. Ask questions in real-time, collaborate with peers, and get instant feedback from instructors. Recordings available for review.
              </p>
            </div>

            <div className="feature-box">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaBookOpen /> Comprehensive Learning Materials</h3>
              <p style={{ marginTop: '1rem' , textAlign: 'left' }}>
                Access well-organized course materials, lecture notes, code repositories, design files, and templates. Materials are updated regularly to reflect industry standards and latest best practices.
              </p>
            </div>

            <div className="feature-box">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaTrophy /> Recognized Certifications</h3>
              <p style={{ marginTop: '1rem' , textAlign: 'left' }}>
                Earn certificates recognized by leading companies and industry bodies. Display your credentials on LinkedIn, resume, and job applications. Certificates remain valid for life.
              </p>
            </div>

            <div className="feature-box">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaUsers /> Mentorship & Support</h3>
              <p style={{ marginTop: '1rem' , textAlign: 'left' }}>
                Get paired with experienced mentors for personalized guidance. Discuss your learning journey, career goals, and challenges. Access to a community of learners and professionals for networking.
              </p>
            </div>

            <div className="feature-box">
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><FaClock /> Flexible Learning Options</h3>
              <p style={{ marginTop: '1rem' , textAlign: 'left' }}>
                Choose from full-time, part-time, weekend, and online batches. Pace your learning according to your schedule and preferences. Self-paced learning with structured milestones.
              </p>
            </div>
          </div>
        </section>



        {/* Training Delivery Models */}
        <section>
          <h2>Training Delivery Models</h2>
          <div className="grid grid-3">
            <div className="card">
              <div className="card-icon"><FaUniversity /></div>
              <h3>Classroom Training</h3>
              <p>
                Traditional in-person learning in our state-of-the-art facilities. Interact with instructors and peers face-to-face. Perfect for collaborative learning and practical demonstrations.
              </p>
              <ul style={{ marginTop: '1rem' }}>
                <li>Live instruction</li>
                <li>Hands-on labs</li>
                <li>Networking opportunities</li>
                <li>Immediate support</li>
              </ul>
            </div>

            <div className="card">
              <div className="card-icon"><FaLaptop /></div>
              <h3>Online Learning</h3>
              <p>
                Flexible online training accessible from anywhere. Live sessions, recorded lectures, and self-paced modules. Full support from instructors through chat, email, and video calls.
              </p>
              <ul style={{ marginTop: '1rem' }}>
                <li>Live video classes</li>
                <li>Recorded sessions</li>
                <li>Online assignments</li>
                <li>Email support</li>
              </ul>
            </div>

            <div className="card">
              <div className="card-icon"><FaSyncAlt /></div>
              <h3>Hybrid Model</h3>
              <p>
                Blend of online and offline training for maximum flexibility. Attend some sessions online and some in-person. Gives you the best of both worlds with flexibility and hands-on experience.
              </p>
              <ul style={{ marginTop: '1rem' }}>
                <li>Mix of online & offline</li>
                <li>Maximum flexibility</li>
                <li>Community atmosphere</li>
                <li>Practical sessions in-person</li>
              </ul>
            </div>
          </div>
        </section>



        {/* Additional Support Services */}
        <section>
          <h2>Additional Support Services</h2>
          <div className="grid grid-2">
            <div className="feature-box">
              <h3>✓ Interview Preparation</h3>
              <p>
                Mock interviews, behavioral coaching, technical interview practice, and salary negotiation training. Get industry-specific interview tips from professionals working in top companies.
              </p>
            </div>

            <div className="feature-box">
              <h3>✓ Resume & LinkedIn Optimization</h3>
              <p>
                Professional resume writing, LinkedIn profile optimization, and portfolio building. Stand out to recruiters with a compelling professional profile that highlights your skills.
              </p>
            </div>

            <div className="feature-box">
              <h3>✓ Job Board Access</h3>
              <p>
                Exclusive access to our job board with openings from 100+ partner companies. Direct referrals from EduNova to top employers. Lifetime job alerts in your field.
              </p>
            </div>

            <div className="feature-box">
              <h3>✓ Alumni Network</h3>
              <p>
                Join a community of 10,000+ successful professionals across leading companies. Network, get mentorship, and discover career opportunities through alumni connections.
              </p>
            </div>

            <div className="feature-box">
              <h3>✓ Scholarship & Financial Assistance</h3>
              <p>
                Merit-based scholarships, EMI payment options, and financial assistance for deserving candidates. We believe quality education should be accessible to all.
              </p>
            </div>

            <div className="feature-box">
              <h3>✓ Continuous Learning Path</h3>
              <p>
                Structured learning path recommendations based on your goals. Guidance on which courses to take and in what sequence for maximum career impact.
              </p>
            </div>
          </div>
        </section>

        {/* Training Schedule */}
        <section>
          <h2>Training Schedule & Batches</h2>
          <div className="grid grid-2">
            <div className="card">
              <h3>Ongoing Batch Timings</h3>
              <ul style={{ lineHeight: '2' }}>
                <li><strong>Morning Batch:</strong> 9:00 AM - 1:00 PM</li>
                <li><strong>Afternoon Batch:</strong> 2:00 PM - 6:00 PM</li>
                <li><strong>Evening Batch:</strong> 6:30 PM - 9:30 PM</li>
                <li><strong>Weekend Batch:</strong> Saturday & Sunday, 10 AM - 2 PM</li>
              </ul>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-light)' }}>
                Classes run 5-6 days per week depending on course type and intensity.
              </p>
            </div>

            <div className="card">
              <h3>Program Duration</h3>
              <ul style={{ lineHeight: '2' }}>
                <li><strong>Express Programs:</strong> 3-4 weeks</li>
                <li><strong>Standard Programs:</strong> 6-8 weeks</li>
                <li><strong>Comprehensive Programs:</strong> 10-12 weeks</li>
                <li><strong>Certification Prep:</strong> 8-10 weeks</li>
              </ul>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-light)' }}>
                Choose based on your current skills, learning pace, and career timeline.
              </p>
            </div>
          </div>
        </section>


        {/* Why Choose Our Services */}
        <section>
  <h2>Why Choose EduNova Services?</h2>

  <ul className="why-list">
    <li> <strong>10,000+ Satisfied Students</strong> with 95%+ success rate across programs</li>
    <li> <strong>Industry Experts</strong> as instructors with 10-20+ years experience</li>
    <li> <strong>Proven Track Record</strong> of successful placements in top companies</li>
    <li> <strong>Affordable Pricing</strong> with flexible payment options and scholarships</li>
    <li> <strong>Comprehensive Support</strong> from career counseling to job placement</li>
    <li> <strong>Flexible Schedules</strong> - Choose timing and mode that suits you</li>
    <li> <strong>100% Money-Back Guarantee</strong> if not satisfied (within 7 days)</li>
    <li> <strong>Lifetime Access</strong> to course materials and recorded sessions</li>
  </ul>
</section>


        {/* CTA */}
        <section style={{ textAlign: 'center', padding: '2rem', backgroundColor: 'rgba(0, 63, 135, 0.05)', borderRadius: '8px' }}>
          <h2>Ready to Transform Your Skills?</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
            Choose the right training service and start your journey to career excellence.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/courses" className="btn btn-primary">Explore Courses</Link>
            <Link to="/contact" className="btn btn-secondary">Book Free Consultation</Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Services;
