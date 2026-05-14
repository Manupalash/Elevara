import React from 'react';
import './Loader.scss';

const Loader = ({ fullScreen = true, message = "Loading..." }) => {
    return (
        <div className={`loader-container ${fullScreen ? 'fullscreen' : ''}`}>
            <div className="loader">
                <div className="loader-ring"></div>
                <div className="loader-ring"></div>
                <div className="loader-ring"></div>
                <div className="loader-core"></div>
            </div>
            {message && <p className="loader-message">{message}</p>}
        </div>
    );
};

export default Loader;
