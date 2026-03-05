import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaSignInAlt, FaEnvelope, FaLock } from 'react-icons/fa';

function Login() {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const users = JSON.parse(localStorage.getItem('eduNovaUsers') || '[]');
        const user = users.find(u => u.email === formData.email);

        if (user) {
            if (user.password === formData.password) {
                // Successful login
                localStorage.setItem('eduNovaAuth', JSON.stringify({ isAuthenticated: true, email: user.email }));
                navigate('/');
            } else {
                setError('Incorrect password.');
            }
        } else {
            // User not found, redirect to registration
            navigate('/register');
        }
    };

    return (
        <div className="auth-bg">
            <div className="auth-container">
                <div className="auth-card">
                    <div className="auth-header">
                        <FaSignInAlt className="auth-icon" />
                        <h2>Welcome Back</h2>
                        <p>Login to access your dashboard</p>
                    </div>
                    {error && <div className="auth-error">{error}</div>}
                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label>Email Address</label>
                            <div className="input-with-icon">
                                <FaEnvelope className="input-icon" />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <div className="input-with-icon">
                                <FaLock className="input-icon" />
                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                        <button type="submit" className="auth-submit-btn">Login</button>
                    </form>
                    <div className="auth-footer">
                        <p>Don't have an account? <Link to="/register">Register here</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
