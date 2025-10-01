import React from 'react';
import Header from './components/Header';
import LanguageWindow from './components/LanguageWindow';
import languages from './data/languages.json';
import './assets/styles/main.css';

function App() {
    return (
        <div className="app">
            <Header />
            <div className="language-windows">
                {languages.map((language) => (
                    <LanguageWindow 
                        key={language.name} 
                        name={language.name} 
                        description={language.description} 
                        examples={language.examples} 
                    />
                ))}
            </div>
        </div>
    );
}

export default App;