import React from 'react';

const Header = () => {
    return (
        <header style={{ backgroundColor: '#ff69b4', padding: '20px', textAlign: 'center' }}>
            <h1 style={{ color: '#fff' }}>Programming Languages</h1>
            <nav>
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                    <li style={{ display: 'inline', margin: '0 15px' }}>
                        <a href="#python" style={{ color: '#fff', textDecoration: 'none' }}>Python</a>
                    </li>
                    <li style={{ display: 'inline', margin: '0 15px' }}>
                        <a href="#javascript" style={{ color: '#fff', textDecoration: 'none' }}>JavaScript</a>
                    </li>
                    <li style={{ display: 'inline', margin: '0 15px' }}>
                        <a href="#java" style={{ color: '#fff', textDecoration: 'none' }}>Java</a>
                    </li>
                    <li style={{ display: 'inline', margin: '0 15px' }}>
                        <a href="#csharp" style={{ color: '#fff', textDecoration: 'none' }}>C#</a>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;