import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { updateApiKey } from '../services/user.api';
import { Key, ArrowLeft, Save, ExternalLink, ShieldCheck } from 'lucide-react';
import '../style/profile.scss';

const Settings = () => {
    const [apiKey, setApiKey] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            await updateApiKey(apiKey);
            setMessage({ type: 'success', text: 'API Key updated successfully! Your interview reports will now use your personal quota.' });
            setApiKey('');
        } catch (err) {
            setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to update API Key. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="profile-page">
            <header className="profile-header">
                <button onClick={() => navigate('/dashboard')} className="back-btn">
                    <ArrowLeft size={18} /> Back to Dashboard
                </button>
                <h1>Settings</h1>
            </header>

            <main className="profile-content">
                <div className="settings-card">
                    <div className="card-header">
                        <Key className="header-icon" />
                        <div>
                            <h2>Gemini API Configuration</h2>
                            <p>Configure your personal API key to ensure uninterrupted service.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="settings-form">
                        <div className="input-group">
                            <label htmlFor="apiKey">Gemini API Key</label>
                            <div className="input-wrapper">
                                <input
                                    type="password"
                                    id="apiKey"
                                    placeholder="Enter your API key (starts with AIza...)"
                                    value={apiKey}
                                    onChange={(e) => setApiKey(e.target.value)}
                                    required
                                />
                            </div>
                            <p className="input-hint">
                                Your key is encrypted before being stored in our database.
                            </p>
                        </div>

                        <button type="submit" className="button primary-button save-btn" disabled={loading}>
                            {loading ? 'Saving...' : <><Save size={18} /> Save API Key</>}
                        </button>
                    </form>

                    {message.text && (
                        <div className={`message-box ${message.type}`}>
                            {message.type === 'success' ? <ShieldCheck size={18} /> : null}
                            <p>{message.text}</p>
                        </div>
                    )}
                </div>

                <div className="info-card">
                    <h3>How to get a free API Key?</h3>
                    <ol>
                        <li>Go to <a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer">Google AI Studio <ExternalLink size={14} /></a>.</li>
                        <li>Sign in with your Google account.</li>
                        <li>Click on <strong>"Get API key"</strong> in the sidebar.</li>
                        <li>Create a new API key in a new project.</li>
                        <li>Copy and paste the key into the field above.</li>
                    </ol>
                    <p className="note">
                        <strong>Note:</strong> The free tier of Gemini is generous but still has its own limits. Using your own key ensures your interview reports are generated using your personal quota.
                    </p>
                </div>
            </main>
        </div>
    );
};

export default Settings;
