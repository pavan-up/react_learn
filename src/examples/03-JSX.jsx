/**
 * WRITING MARKUP WITH JSX
 * =======================
 * JSX is a syntax extension for JavaScript that lets you write HTML-like markup
 * 
 * KEY RULES:
 * 1. Return a single root element (or use fragments)
 * 2. Close all tags (including self-closing ones)
 * 3. Use camelCase for attributes (className, onClick, etc.)
 * 
 * EDGE CASES & GOTCHAS:
 * 1. class → className, for → htmlFor
 * 2. style attribute takes an object, not a string
 * 3. Comments in JSX need special syntax: {/* comment *\/}
 * 4. Can't use if/else inside JSX (use ternary or logical &&)
 * 5. False, null, undefined don't render (but 0 does!)
 * 6. Fragments can be <></> or <React.Fragment> (need key? use latter)
 */

import React, { useState } from 'react';

export default function JSXExample() {
  const [showDetails, setShowDetails] = useState(true);
  const [count, setCount] = useState(0);

  // JSX can be stored in variables
  const header = <h2>JSX in Variables</h2>;

  // Edge case: Inline styles use camelCase and object syntax
  const boxStyle = {
    backgroundColor: '#f0f0f0',
    borderRadius: '8px',
    padding: '15px',
    marginBottom: '10px'
  };

  return (
    <div className="example-container">
      <h1>03 - Writing Markup with JSX</h1>

      {/* ✅ This is how you write comments in JSX */}

      <section style={boxStyle}>
        <h2>Basic JSX Rules</h2>
        
        {/* Rule 1: Return single root element */}
        <div>
          <p>Everything must be wrapped in a single parent</p>
          <p>Or use a Fragment to avoid extra DOM nodes</p>
        </div>

        {/* Rule 2: Self-closing tags must have / */}
        <img src="https://via.placeholder.com/150" alt="Placeholder" />
        <br />
        <input type="text" placeholder="All tags must close" />
      </section>

      <section style={boxStyle}>
        <h2>JSX Attribute Naming (camelCase)</h2>
        <div className="highlight">
          {/* ❌ class → ✅ className */}
          <p className="text-blue">className instead of class</p>
        </div>
        
        {/* ❌ for → ✅ htmlFor */}
        <label htmlFor="input-id">htmlFor instead of for: </label>
        <input id="input-id" type="text" />

        {/* onClick, onChange, onSubmit - all camelCase */}
        <button onClick={() => alert('Event handlers are camelCase!')}>
          Click Me
        </button>
      </section>

      <section style={boxStyle}>
        <h2>Style Attribute - Object Only!</h2>
        
        {/* ❌ WRONG - string style */}
        {/* <div style="color: red">Won't work!</div> */}
        
        {/* ✅ CORRECT - object with camelCase properties */}
        <div style={{ 
          color: 'blue', 
          fontSize: '18px',
          fontWeight: 'bold',
          backgroundColor: 'yellow',
          padding: '10px'
        }}>
          Styles must be an object with camelCase properties!
        </div>

        <div style={boxStyle}>
          Styles can also be in variables
        </div>
      </section>

      <section style={boxStyle}>
        <h2>Conditional Rendering in JSX</h2>
        
        <button onClick={() => setShowDetails(!showDetails)}>
          Toggle Details
        </button>

        {/* Method 1: Ternary operator */}
        {showDetails ? (
          <div style={{ marginTop: '10px', padding: '10px', background: '#d4edda' }}>
            <p>✅ Details are shown (ternary operator)</p>
          </div>
        ) : (
          <div style={{ marginTop: '10px', padding: '10px', background: '#f8d7da' }}>
            <p>❌ Details are hidden (ternary operator)</p>
          </div>
        )}

        {/* Method 2: Logical AND (&&) */}
        {showDetails && (
          <div style={{ marginTop: '10px', padding: '10px', background: '#d1ecf1' }}>
            <p>This only shows when showDetails is true (&&)</p>
          </div>
        )}

        {/* ❌ Can't use if/else directly in JSX */}
        {/* This won't work:
          {
            if (showDetails) {
              return <p>Details</p>
            }
          }
        */}
      </section>

      <section style={boxStyle}>
        <h2>Fragments - Avoid Extra DOM Nodes</h2>
        
        {/* Short syntax fragment (can't have keys or attributes) */}
        <>
          <p>Fragment allows multiple elements</p>
          <p>Without adding extra DOM nodes</p>
        </>

        {/* Long syntax fragment (can have key attribute) */}
        <div>
          {['item1', 'item2'].map((item) => (
            <React.Fragment key={item}>
              <dt>{item}</dt>
              <dd>Description of {item}</dd>
            </React.Fragment>
          ))}
        </div>
      </section>

      <section style={boxStyle} className="edge-case">
        <h3>⚠️ JSX Edge Cases & Gotchas</h3>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0' }}>
          <h4>1. Rendering false, null, undefined, true</h4>
          <p>false: {false} (renders nothing)</p>
          <p>null: {null} (renders nothing)</p>
          <p>undefined: {undefined} (renders nothing)</p>
          <p>true: {true} (renders nothing)</p>
          <p><strong>But 0 DOES render:</strong> {count} (count is {count})</p>
          <button onClick={() => setCount(0)}>Set to 0</button>
          <p style={{ color: 'red' }}>
            ⚠️ Be careful with: {'{'}count && &lt;div&gt;{count}&lt;/div&gt;{'}'}
            <br />
            {count && <div>{55}</div>}
            <br />
            If count is 0, it will render "0" instead of nothing!
          </p>
        </div>

        <div style={{ background: '#f8d7da', padding: '10px', margin: '10px 0' }}>
          <h4>2. String Conversion in Expressions</h4>
          <p>Number: {42}</p>
          <p>Array (joined automatically): {[1, 2, 3]}</p>
          <p>Object (ERROR if rendered directly): 
            {/* {myObject} would cause an error */}
            {/* {{ name: 'React', type: 'Library' }} */}
            {JSON.stringify({ name: 'React', type: 'Library' })}
          </p>
        </div>

        <div style={{ background: '#d4edda', padding: '10px', margin: '10px 0' }}>
          <h4>3. XSS Protection</h4>
          <p>React escapes values by default, preventing XSS attacks:</p>
          <div>
            {`<script>alert('This is safe!')</script>`}
          </div>
          <p>To render raw HTML (dangerous), you need dangerouslySetInnerHTML</p>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0' }}>
          <h4>4. Adjacent JSX Elements Must Be Wrapped</h4>
          <code style={{ display: 'block', background: '#f5f5f5', padding: '10px' }}>
            {`// ❌ WRONG:\nreturn (\n  <h1>Title</h1>\n  <p>Text</p>\n)\n\n// ✅ CORRECT:\nreturn (\n  <>\n    <h1>Title</h1>\n    <p>Text</p>\n  </>\n)`}
          </code>
        </div>
      </section>
    </div>
  );
}
