/**
 * ADDING STYLES
 * =============
 * React supports multiple ways to style components
 * 
 * METHODS:
 * 1. Inline styles (style prop with object)
 * 2. CSS classes (className prop)
 * 3. CSS Modules
 * 4. Styled Components / CSS-in-JS (libraries)
 * 
 * EDGE CASES & GOTCHAS:
 * 1. Inline styles are OBJECTS, not strings
 * 2. CSS properties use camelCase (backgroundColor vs background-color)
 * 3. Numeric values default to 'px' (but not all properties!)
 * 4. className can be dynamic (use template literals or libraries)
 * 5. CSS Modules scope styles locally by default
 * 6. Global styles can leak into components
 */

import { useState } from 'react';
import './styles-example.css'; // Regular CSS import

export default function Styles() {
  const [isActive, setIsActive] = useState(false);
  const [fontSize, setFontSize] = useState(16);

  // Method 1: Style object (can be reused)
  const cardStyle = {
    border: '2px solid #ddd',
    borderRadius: '8px',
    padding: '20px',
    margin: '10px 0',
    backgroundColor: '#f9f9f9'
  };

  // Dynamic styles
  const buttonStyle = {
    backgroundColor: isActive ? '#4CAF50' : '#ccc',
    color: isActive ? 'white' : 'black',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  };

  // Edge case: Not all numeric values become 'px'
  const mixedUnitsStyle = {
    width: 200,           // → '200px'
    height: 100,          // → '100px'
    fontSize: fontSize,   // → '16px'
    lineHeight: 1.5,      // → '1.5' (unitless!)
    flex: 1,              // → '1' (unitless!)
    zIndex: 10,           // → '10' (unitless!)
    opacity: 0.8          // → '0.8' (unitless!)
  };

  return (
    <div className="example-container">
      <h1>04 - Adding Styles</h1>

      {/* Method 1: Inline Styles */}
      <section style={cardStyle}>
        <h2>Method 1: Inline Styles</h2>
        <div style={{ 
          color: 'blue', 
          fontSize: '18px',
          fontWeight: 'bold',
          textDecoration: 'underline'
        }}>
          Inline styles use camelCase properties
        </div>

        <div style={{
          marginTop: '10px',
          padding: '10px',
          backgroundColor: '#ffe6e6',
          borderLeft: '4px solid red'
        }}>
          <strong>Properties:</strong> backgroundColor, fontSize, marginTop (not background-color!)
        </div>
      </section>

      {/* Method 2: CSS Classes */}
      <section style={cardStyle}>
        <h2>Method 2: CSS Classes (className)</h2>
        
        <div className="styled-box">
          This uses className prop (not 'class')
        </div>

        <div className="styled-box blue">
          Multiple classes with space-separated string
        </div>

        {/* Dynamic className */}
        <button 
          className={`toggle-button ${isActive ? 'active' : 'inactive'}`}
          onClick={() => setIsActive(!isActive)}
        >
          {isActive ? 'Active' : 'Inactive'} (Watch React Scan!)
        </button>

        <div className={isActive ? 'highlight-green' : 'highlight-red'}>
          Conditional className based on state
        </div>
      </section>

      {/* Mixing inline and className */}
      <section style={cardStyle}>
        <h2>Method 3: Combining Inline + className</h2>
        
        <div 
          className="styled-box"
          style={{ backgroundColor: '#d4edda' }}
        >
          You can combine className and inline styles.
          Inline styles have higher specificity!
        </div>
      </section>

      {/* Dynamic styles */}
      <section style={cardStyle}>
        <h2>Dynamic Styles</h2>
        
        <button style={buttonStyle} onClick={() => setIsActive(!isActive)}>
          Click to toggle (state: {isActive ? 'ON' : 'OFF'})
        </button>

        <div style={{ marginTop: '20px' }}>
          <label>Font Size: {fontSize}px</label>
          <input 
            type="range" 
            min="12" 
            max="32" 
            value={fontSize}
            onChange={(e) => setFontSize(Number(e.target.value))}
          />
          <p style={{ fontSize: `${fontSize}px` }}>
            This text size changes dynamically!
          </p>
        </div>
      </section>

      {/* Edge cases */}
      <section style={cardStyle} className="edge-case">
        <h3>⚠️ Styling Edge Cases & Gotchas</h3>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0' }}>
          <h4>1. Numeric Values and Units</h4>
          <div style={mixedUnitsStyle}>
            Most numeric values become 'px', but not all!
          </div>
          <ul>
            <li>width: 200 → '200px' ✅</li>
            <li>lineHeight: 1.5 → '1.5' (unitless) ✅</li>
            <li>flex: 1 → '1' (unitless) ✅</li>
            <li>zIndex: 10 → '10' (unitless) ✅</li>
            <li>opacity: 0.8 → '0.8' (unitless) ✅</li>
          </ul>
          <p>If you need other units, use strings: '2em', '50%', '10vh'</p>
        </div>

        <div style={{ background: '#f8d7da', padding: '10px', margin: '10px 0' }}>
          <h4>2. CSS Property Names</h4>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#e0e0e0' }}>
                <th style={{ padding: '8px', border: '1px solid #ccc' }}>CSS</th>
                <th style={{ padding: '8px', border: '1px solid #ccc' }}>JSX (camelCase)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '8px', border: '1px solid #ccc' }}>background-color</td>
                <td style={{ padding: '8px', border: '1px solid #ccc' }}>backgroundColor</td>
              </tr>
              <tr>
                <td style={{ padding: '8px', border: '1px solid #ccc' }}>font-size</td>
                <td style={{ padding: '8px', border: '1px solid #ccc' }}>fontSize</td>
              </tr>
              <tr>
                <td style={{ padding: '8px', border: '1px solid #ccc' }}>border-radius</td>
                <td style={{ padding: '8px', border: '1px solid #ccc' }}>borderRadius</td>
              </tr>
              <tr>
                <td style={{ padding: '8px', border: '1px solid #ccc' }}>z-index</td>
                <td style={{ padding: '8px', border: '1px solid #ccc' }}>zIndex</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={{ background: '#d4edda', padding: '10px', margin: '10px 0' }}>
          <h4>3. CSS Variables (Custom Properties)</h4>
          <p style={{ 
            '--custom-color': 'purple',
            color: 'var(--custom-color)'
          }}>
            You can use CSS variables in inline styles!
          </p>
          <code style={{ display: 'block', background: '#f5f5f5', padding: '10px' }}>
            {`style={{ '--custom-color': 'purple', color: 'var(--custom-color)' }}`}
          </code>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0' }}>
          <h4>4. Vendor Prefixes</h4>
          <p>React automatically adds vendor prefixes for you!</p>
          <div style={{ 
            display: 'flex', 
            WebkitJustifyContent: 'center', // Note the capital W
            justifyContent: 'center'
          }}>
            Flexbox with auto-prefixing
          </div>
          <p><small>Note: Vendor prefixes use capital letters (WebkitTransform, MozTransform)</small></p>
        </div>

        <div style={{ background: '#ffe6f0', padding: '10px', margin: '10px 0' }}>
          <h4>5. Style Object Reference</h4>
          <p>⚠️ If you create style objects inside render, it causes re-renders!</p>
          <code style={{ display: 'block', background: '#f5f5f5', padding: '10px' }}>
{`// ❌ BAD - Creates new object every render
<div style={{ color: 'red' }}>...</div>

// ✅ GOOD - Reuses same object reference  
const myStyle = { color: 'red' };
<div style={myStyle}>...</div>`}
          </code>
          <p>React Scan will highlight unnecessary re-renders!</p>
        </div>
      </section>
    </div>
  );
}
