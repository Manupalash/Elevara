import React from 'react';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../../auth/hooks/useAuth';
import { FileText, Target, Brain, Award, ArrowRight, Zap, Briefcase } from 'lucide-react';
import '../style/landing.scss';
import Loader from '../../../components/Loader/Loader';

const LandingPage = () => {
    const { user, loading, handleLogout } = useAuth();
    const navigate = useNavigate();

    const handleCtaClick = () => {
        if (user) {
            navigate('/dashboard');
        } else {
            navigate('/register');
        }
    };

    if (loading) {
        return <Loader fullScreen={true} message="Loading Elevara..." />;
    }

    return (
        <div className="landing-page">
            {/* Header / Nav */}
            <header className="navbar">
                <div className="logo">
                    <span className="logo-icon"><Briefcase size={28} /></span>
                    <div className="logo-content">
                        <span className="logo-text">Elevara<span className="highlight">.</span></span>
                        <span className="tagline">Elevate Your Interviews</span>
                    </div>
                </div>
                <nav className="nav-links">
                    {user ? (
                        <>
                            <button 
                                onClick={() => { handleLogout(); navigate('/'); }} 
                                className="nav-link" 
                                style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1rem', fontFamily: 'inherit' }}>
                                Log Out
                            </button>
                            <button onClick={handleCtaClick} className="button primary-button nav-btn">
                                Dashboard <ArrowRight size={18} />
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-link">Log In</Link>
                            <button onClick={handleCtaClick} className="button primary-button nav-btn">
                                Get Started
                            </button>
                        </>
                    )}
                </nav>
            </header>

            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <div className="badge">
                        <Zap size={16} className="badge-icon" />
                        <span>AI-Powered Interview Coach</span>
                    </div>
                    <h1 className="hero-title">
                        Elevate Your Interview Prep with <span className="highlight">Elevara</span>
                    </h1>
                    <p className="hero-subtitle">
                        Upload your resume and a job description. Our advanced AI will analyze your fit, predict technical and behavioral questions, identify skill gaps, and generate a tailored 7-day preparation plan.
                    </p>
                    <div className="hero-actions">
                        <button onClick={handleCtaClick} className="button primary-button cta-main">
                            {user ? 'Go to Dashboard' : 'Start Preparing Now'} <ArrowRight size={20} />
                        </button>
                    </div>
                </div>
                
                {/* Abstract visual element */}
                <div className="hero-visual">
                    <div className="glass-card visual-card-1">
                        <div className="score-circle">
                            <span className="score">85<span className="percent">%</span></span>
                            <span className="score-label">Match Score</span>
                        </div>
                    </div>
                    <div className="glass-card visual-card-2">
                        <Target size={32} className="card-icon" />
                        <div className="card-lines">
                            <div className="line title-line"></div>
                            <div className="line"></div>
                            <div className="line short"></div>
                        </div>
                    </div>
                    <div className="glass-card visual-card-3">
                        <Brain size={32} className="card-icon highlight-icon" />
                        <span className="card-text">AI Predicted Questions</span>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features">
                <div className="section-header">
                    <h2>Everything You Need to <span className="highlight">Succeed</span></h2>
                    <p>Comprehensive analysis tailored specifically to you and your target role.</p>
                </div>
                
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="icon-wrapper">
                            <Target size={28} />
                        </div>
                        <h3>Match Score Analysis</h3>
                        <p>See exactly how well your resume aligns with the job description and understand why.</p>
                    </div>
                    
                    <div className="feature-card">
                        <div className="icon-wrapper">
                            <Brain size={28} />
                        </div>
                        <h3>Tailored Questions</h3>
                        <p>Practice with 10+ AI-predicted technical and behavioral questions customized for the role.</p>
                    </div>
                    
                    <div className="feature-card">
                        <div className="icon-wrapper">
                            <Award size={28} />
                        </div>
                        <h3>Skill Gap Identification</h3>
                        <p>Discover missing skills and their severity to focus your learning where it matters most.</p>
                    </div>
                    
                    <div className="feature-card">
                        <div className="icon-wrapper">
                            <FileText size={28} />
                        </div>
                        <h3>7-Day Prep Plan</h3>
                        <p>Follow a structured, day-by-day action plan designed to close gaps and build confidence.</p>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="how-it-works">
                <h2>How <span className="highlight">Elevara</span> Works</h2>
                <div className="steps-container">
                    <div className="step">
                        <div className="step-number">1</div>
                        <h3>Upload Documents</h3>
                        <p>Provide your current resume, a brief self-description, and the target job description.</p>
                    </div>
                    <div className="step-connector"></div>
                    <div className="step">
                        <div className="step-number">2</div>
                        <h3>AI Analysis</h3>
                        <p>Our AI processes the data to generate a comprehensive, highly personalized interview report.</p>
                    </div>
                    <div className="step-connector"></div>
                    <div className="step">
                        <div className="step-number">3</div>
                        <h3>Prepare & Ace It</h3>
                        <p>Follow your tailored prep plan, practice the predicted questions, and land the job.</p>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-content">
                    <div className="footer-logo">
                        <span className="logo-icon"><Briefcase size={24} /></span>
                        <span className="logo-text">Elevara<span className="highlight">.</span></span>
                    </div>
                    <p className="copyright">© 2026 Elevara. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
