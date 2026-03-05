import React, { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaCommentDots, FaHandshake, FaMapMarkerAlt } from 'react-icons/fa';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    message: ''
  });

  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for contacting us! We will get back to you shortly.');
    setFormData({ name: '', email: '', phone: '', course: '', message: '' });
  };

  const toggleFAQ = (index) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: 'What is the duration of your courses?',
      answer: 'Our courses range from 3-12 weeks depending on the program. Express programs take 3-4 weeks, standard programs take 6-8 weeks, and comprehensive programs take 10-12 weeks. You can choose a program duration that fits your schedule and learning pace.'
    },
    {
      question: 'Do you offer online courses?',
      answer: 'Yes! We offer online, offline, and hybrid training models. Online courses provide flexibility with live interactive sessions, recorded lectures, and self-paced modules. You can choose the mode that works best for you.'
    },
    {
      question: 'What is your placement record?',
      answer: 'We have a 95%+ placement rate with an average salary hike of 40-50% for our graduates. We partner with 100+ companies including Fortune 500 enterprises to facilitate job placements for our students.'
    },
    {
      question: 'Are certificates issued by your institute recognized?',
      answer: 'Yes, our certificates are industry-recognized and valued by leading companies and professional bodies. They are valid for life and can be displayed on LinkedIn, resumes, and job applications.'
    },
    {
      question: 'What are the prerequisites for enrolling in courses?',
      answer: 'Most of our courses are designed for beginners, but some intermediate/advanced courses require basic knowledge. We have beginner, intermediate, and advanced level courses. Check individual course pages for specific prerequisites.'
    },
    {
      question: 'Do you offer scholarships or financial assistance?',
      answer: 'Yes, we offer merit-based scholarships, EMI payment options, and financial assistance for deserving candidates. Contact our admission team to learn about the current scholarship options available.'
    },
    {
      question: 'What is your refund policy?',
      answer: 'We offer a 100% money-back guarantee if you\'re not satisfied within 7 days of enrollment. After that, a refund equal to the unused portion of the course may be available. Check our detailed refund policy or contact support.'
    },
    {
      question: 'How can I get career counseling?',
      answer: 'All our students get access to career counseling services. You can book a session with our career counselors to discuss your goals, resume, interview preparation, and job opportunities. It\'s included in your course enrollment.'
    },
    {
      question: 'Can I access course materials after completion?',
      answer: 'Yes! You get lifetime access to course materials, recorded sessions, and resources. You can review the content anytime and download materials for future reference.'
    },
    {
      question: 'What industries do your graduates work in?',
      answer: 'Our graduates work across IT, digital marketing, finance, healthcare, e-commerce, and more. They hold positions like developers, data analysts, digital marketers, project managers, and UX designers in companies ranging from startups to Fortune 500 enterprises.'
    },
    {
      question: 'How do I enroll in a course?',
      answer: 'Visit our Courses page, select your desired course, and click "Enroll Now". You can also contact our admission team at info@edunova.com or call +1 (555) 123-4567 for guidance. We also offer free consultations.'
    },
    {
      question: 'Do you offer corporate training for groups?',
      answer: 'Yes, we offer customized corporate training solutions for organizations and teams. We can design programs tailored to your company\'s specific needs. Contact our corporate training team for details and quotes.'
    }
  ];

  return (
    <main>
      <section className="hero">
        <div className="page-container">
          <h1>Contact Us & Get Support</h1>
          <p>We're here to answer your questions and help you achieve your career goals</p>
          <div style={{ fontSize: '2rem', margin: '1.5rem 0', display: 'flex', gap: '2rem', justifyContent: 'center' }}>
            <FaPhoneAlt /> <FaEnvelope /> <FaCommentDots /> <FaHandshake />
          </div>
        </div>
      </section>


      <div className="page-container">
        {/* Contact Information */}
        <section>
          <h2>Get in Touch</h2>
          <div className="grid grid-3">
            <div className="card">
              <div className="card-icon"><FaMapMarkerAlt /></div>
              <h3>Visit Us</h3>
              <p>
                <strong>EduNova Training Foundation</strong><br />
                123 Learning Street<br />
                Education City, Noida, Uttar Pradesh 201301<br />
                India
              </p>
              <p style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
                <strong>Office Hours:</strong><br />
                Monday - Friday: 9 AM - 6 PM<br />
                Saturday: 10 AM - 4 PM<br />
                Sunday: Closed
              </p>
            </div>

            <div className="card">
              <div className="card-icon"><FaPhoneAlt /></div>
              <h3>Call Us</h3>
              <p>
                <strong>Main Inquiry:</strong><br />
                +91 8636547896<br /><br />
                <strong>Admission Support:</strong><br />
                +91 8636547897<br /><br />
                <strong>Corporate Training:</strong><br />
                +91 8636547898
              </p>
            </div>

            <div className="card">
              <div className="card-icon"><FaEnvelope /></div>
              <h3>Email Us</h3>
              <p>
                <strong>General Inquiry:</strong><br />
                info@edunova.com<br /><br />
                <strong>Admissions:</strong><br />
                admissions@edunova.com<br /><br />
                <strong>Placements:</strong><br />
                placements@edunova.com
              </p>
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section>
          <h2>Send us a Message</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text align left"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="+91 8956231478"
              />
            </div>

            <div className="form-group">
              <label htmlFor="course">Course of Interest</label>
              <select id="course" name="course" value={formData.course} onChange={handleChange}>
                <option value="">Select a course</option>
                <option value="python">Python for Data Science</option>
                <option value="fullstack">Full Stack Web Development</option>
                <option value="digital">Digital Marketing Bootcamp</option>
                <option value="softskills">Business Communication & Soft Skills</option>
                <option value="aws">AWS Cloud Computing</option>
                <option value="uxui">UI/UX Design Mastery</option>
                <option value="java">Java Programming & Spring Boot</option>
                <option value="ml">Machine Learning Fundamentals</option>
                <option value="other">Other / Unsure</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell us more about your inquiry or goals..."
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </section>

        {/* Social Media */}
        <section style={{ textAlign: 'center', padding: '2rem', backgroundColor: 'rgba(0, 63, 135, 0.05)', borderRadius: '8px' }}>
          <h2>Follow Us on Social Media</h2>
          <p style={{ marginBottom: '1.5rem', fontSize: '1.05rem' }}>
            Stay updated with latest courses, tips, and success stories
          </p>
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#facebook" style={{ fontSize: '1.3rem', color: 'var(--primary-blue)', textDecoration: 'none', transition: 'all 0.3s ease' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--accent-orange)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--primary-blue)'}>
              Facebook
            </a>
            <a href="#linkedin" style={{ fontSize: '1.3rem', color: 'var(--primary-blue)', textDecoration: 'none', transition: 'all 0.3s ease' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--accent-orange)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--primary-blue)'}>
              LinkedIn
            </a>
            <a href="#twitter" style={{ fontSize: '1.3rem', color: 'var(--primary-blue)', textDecoration: 'none', transition: 'all 0.3s ease' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--accent-orange)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--primary-blue)'}>
              Twitter
            </a>
            <a href="#instagram" style={{ fontSize: '1.3rem', color: 'var(--primary-blue)', textDecoration: 'none', transition: 'all 0.3s ease' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--accent-orange)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--primary-blue)'}>
              Instagram
            </a>
            <a href="#youtube" style={{ fontSize: '1.3rem', color: 'var(--primary-blue)', textDecoration: 'none', transition: 'all 0.3s ease' }}
              onMouseEnter={(e) => e.target.style.color = 'var(--accent-orange)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--primary-blue)'}>
              YouTube
            </a>
          </div>
        </section>

        {/* FAQ Section */}
        <section>
          <h2>Frequently Asked Questions</h2>
          <p style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '1.05rem' }}>
            Find answers to common questions about our courses and services
          </p>

          <div className="faq-container">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <div
                  className={`faq-question ${expandedFAQ === index ? 'active' : ''}`}
                  onClick={() => toggleFAQ(index)}
                >
                  <span>{faq.question}</span>
                  <span className={`faq-toggle ${expandedFAQ === index ? 'active' : ''}`}>▼</span>
                </div>
                <div className={`faq-answer ${expandedFAQ === index ? 'active' : ''}`}>
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Additional Help */}
        <section style={{ textAlign: 'center', padding: '2rem', backgroundColor: 'rgba(168, 0, 150, 0.05)', borderRadius: '8px', marginTop: '2rem' }}>
          <h2>Still Have Questions?</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
            Our team is ready to help! Schedule a free consultation with our admission counselors.
          </p>
          <button className="btn btn-primary" style={{ marginRight: '1rem', marginBottom: '1rem' }}>
            Book Free Consultation
          </button>
          <button className="btn btn-secondary">
            Download Course Brochure
          </button>
        </section>
      </div>
    </main>
  );
}

export default Contact;
