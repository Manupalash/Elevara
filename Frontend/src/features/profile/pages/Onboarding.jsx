import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { updateApiKey } from '../services/user.api';
import { Key, Sparkles, ArrowRight, ExternalLink, ShieldCheck } from 'lucide-react';
import '../style/profile.scss';

const Onboarding = () => {
    const [apiKey, setApiKey] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await updateApiKey(apiKey);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save API Key. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleSkip = () => {
        navigate('/dashboard');
    };

    return (
        <div className="profile-page onboarding-view">
            <div className="onboarding-container">
                <div className="onboarding-header">
                    <div className="icon-badge">
                        <Sparkles size={32} />
                    </div>
                    <h1>Welcome to Elevara!</h1>
                    <p>Let's get your personal AI coach ready for action.</p>
                </div>

                <div className="settings-card onboarding-card">
                    <div className="card-header">
                        <Key className="header-icon" />
                        <div>
                            <h2>Add Your Gemini API Key</h2>
                            <p>To provide you with unlimited high-quality interview prep, we use the "Bring Your Own Key" model.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="settings-form">
                        <div className="input-group">
                            <label htmlFor="apiKey">Gemini API Key</label>
                            <input
                                type="password"
                                id="apiKey"
                                placeholder="Paste your API key here..."
                                value={apiKey}
                                onChange={(e) => setApiKey(e.target.value)}
                                required
                            />
                            <p className="input-hint">
                                <ShieldCheck size={14} /> Your key is encrypted and stored securely.
                            </p>
                        </div>

                        <div className="onboarding-actions">
                            <button type="submit" className="button primary-button" disabled={loading}>
                                {loading ? 'Saving...' : <><Sparkles size={18} /> Complete Setup</>}
                            </button>
                            <button type="button" onClick={handleSkip} className="skip-btn">
                                Skip for now <ArrowRight size={16} />
                            </button>
                        </div>
                    </form>

                    {error && (
                        <div className="message-box error">
                            <p>{error}</p>
                        </div>
                    )}

                    <div className="disclaimer">
                        <p>Don't have a key yet? You can skip this and add it later in the <strong>Settings</strong> page at any time.</p>
                    </div>
                </div>

                <div className="info-card">
                    <h3>Quick Guide: Getting your key</h3>
                    <p>It takes less than 60 seconds and it's free:</p>
                    <ol>
                        <li>Visit <a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer">Google AI Studio <ExternalLink size={14} /></a>.</li>
                        <li>Click <strong>"Get API key"</strong>.</li>
                        <li>Create and copy your key.</li>
                    </ol>
                </div>
            </div>
        </div>
    );
};

export default Onboarding;
