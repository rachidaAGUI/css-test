import React from 'react';

const LanguageWindow = ({ language }) => {
    return (
        <div className="language-window" style={{ backgroundColor: '#ffccff', padding: '20px', borderRadius: '8px', margin: '10px' }}>
            <h2>{language.name}</h2>
            <p>{language.description}</p>
            <h3>Examples:</h3>
            <pre>{language.examples}</pre>
        </div>
    );
};

export default LanguageWindow;