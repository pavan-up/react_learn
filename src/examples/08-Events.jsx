/**
 * RESPONDING TO EVENTS
 * ====================
 * React lets you add event handlers to your JSX
 * 
 * KEY CONCEPTS:
 * 1. Event handlers are functions passed as props
 * 2. Use camelCase (onClick, onChange, onSubmit, etc.)
 * 3. Pass function reference, not function call
 * 4. Event object is passed automatically (synthetic event)
 * 
 * EDGE CASES & GOTCHAS:
 * 1. onClick={handleClick} vs onClick={handleClick()} - latter calls immediately!
 * 2. Synthetic events are pooled (can't access async)
 * 3. Event handlers receive SyntheticEvent, not native Event
 * 4. this binding in class components (not issue in function components)
 * 5. Preventing default and stopping propagation
 * 6. Event delegation differences from vanilla JS
 */

import { useState } from 'react';

export default function RespondingToEvents() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');
  const [lastEvent, setLastEvent] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '' });

  // Basic event handler
  function handleClick() {
    setCount(count + 1);
    setLastEvent('Button clicked!');
  }

  // Event handler with parameter
  function handleClickWithParam(value) {
    setMessage(`You clicked: ${value}`);
    setLastEvent(`Clicked with param: ${value}`);
  }

  // Event handler with event object
  function handleMouseMove(e) {
    setLastEvent(`Mouse at: (${e.clientX}, ${e.clientY})`);
  }

  // Form event handlers
  function handleSubmit(e) {
    e.preventDefault(); // Prevent page reload
    alert(`Submitted: ${formData.name}, ${formData.email}`);
    setLastEvent('Form submitted');
  }

  function handleInputChange(e) {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  // Event propagation
  function handleOuterClick() {
    console.log('Outer div clicked'); 
    setLastEvent('Outer div clicked');
  }

  function handleInnerClick(e) {
    e.stopPropagation(); // Uncomment to stop propagation
    console.log('Inner button clicked');  
    setLastEvent('Inner button clicked');
  }

  function handleInnerInnerClick(e) {
    // e.stopPropagation(); // Uncomment to stop propagation
    console.log('Inner inner button clicked');  
    setLastEvent('Inner inner button clicked');
  }

  return (
    <div className="example-container">
      <h1>08 - Responding to Events</h1>

      <div style={{ 
        position: 'sticky', 
        top: 0, 
        background: '#fff3cd', 
        padding: '10px',
        borderRadius: '8px',
        marginBottom: '20px',
        zIndex: 100
      }}>
        <strong>Last Event:</strong> {lastEvent}
      </div>

      <section style={{ padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
        <h2>Basic Event Handlers</h2>
        
        <button onClick={handleClick}>
          Click Me (Count: {count})
        </button>

        {/* ❌ WRONG - Calls immediately on render causing infinite loop*/}
        {/* <button onClick={handleClick()}>Wrong!</button> */}

        {/* ✅ CORRECT - Inline arrow function */}
        <button 
          onClick={() => setCount(count + 10)}
          style={{ marginLeft: '10px' }}
        >
          Add 10
        </button>
      </section>

      <section style={{ padding: '15px', background: '#e3f2fd', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Event Handlers with Parameters</h2>
        
        <button onClick={() => handleClickWithParam('A')}>
          Option A
        </button>
        <button onClick={() => handleClickWithParam('B')} style={{ marginLeft: '10px' }}>
          Option B
        </button>
        <button onClick={() => handleClickWithParam('C')} style={{ marginLeft: '10px' }}>
          Option C
        </button>
        
        {message && <p style={{ marginTop: '10px' }}>{message}</p>}
      </section>

      <section style={{ padding: '15px', background: '#f3e5f5', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Event Object</h2>
        
        <div 
          onMouseMove={handleMouseMove}
          style={{ 
            background: '#fff', 
            padding: '40px', 
            border: '2px dashed #9c27b0',
            borderRadius: '8px',
            textAlign: 'center'
          }}
        >
          Move your mouse here!
        </div>

        <button 
          onClick={(e) => {
            console.log('Event object:', e);
            console.log('Target:', e.target);
            console.log('Type:', e.type);
            setLastEvent(`Event type: ${e.type}, Target: ${e.target.tagName}`);
          }}
          style={{ marginTop: '10px' }}
        >
          Log Event Object (Check Console)
        </button>
      </section>

      <section style={{ padding: '15px', background: '#e8f5e9', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Form Events</h2>
        
        <form onSubmit={handleSubmit}>
          <div>
            <label>
              Name:
              <input 
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                style={{ marginLeft: '10px', padding: '5px' }}
              />
            </label>
          </div>
          
          <div style={{ marginTop: '10px' }}>
            <label>
              Email:
              <input 
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                style={{ marginLeft: '10px', padding: '5px' }}
              />
            </label>
          </div>
          
          <button type="submit" style={{ marginTop: '10px' }}>
            Submit Form
          </button>
        </form>
      </section>

      <section style={{ padding: '15px', background: '#fff3e0', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Event Propagation (Bubbling)</h2>
{/* ```javascript */}
        <div 
          onClickCapture={handleOuterClick}
          style={{ 
            background: '#ffe0b2', 
            padding: '30px',
            borderRadius: '8px'
          }}
        >
          Outer Div
          <div style={{ marginTop: '10px' }}>
            <div onClickCapture={handleInnerClick}>
              Inner Button (click me!)
              {/* add inner inner with normal bubbling */}
              <div style={{ marginTop: '10px' }}>
                <button onClick={handleInnerInnerClick}>
                  Inner Button (click me!)
                </button>
              </div>  
            </div>
          </div>
          <p style={{ fontSize: '12px', marginTop: '10px' }}>
            Click the button - outer handler fires first due to event capturing!
          </p>
        </div>
{/* ``` */}

        <button 
          onClick={(e) => {
            e.stopPropagation();
            setLastEvent('Propagation stopped!');
          }}
          style={{ marginTop: '10px' }}
        >
          Button with stopPropagation
        </button>
      </section>

      <section style={{ padding: '15px', background: '#fce4ec', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Common Event Types</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <button onClick={() => setLastEvent('onClick')}>onClick</button>
          <button onDoubleClick={() => setLastEvent('onDoubleClick')}>onDoubleClick</button>
          <button onMouseEnter={() => setLastEvent('onMouseEnter')}>onMouseEnter</button>
          <button onMouseLeave={() => setLastEvent('onMouseLeave')}>onMouseLeave</button>
          <input 
            placeholder="onFocus/onBlur"
            onFocus={() => setLastEvent('onFocus')}
            onBlur={() => setLastEvent('onBlur')}
          />
          <input 
            placeholder="onKeyDown/onKeyUp"
            onKeyDown={(e) => setLastEvent(`onKeyDown: ${e.key}`)}
          />
        </div>
      </section>

      <section className="edge-case" style={{ marginTop: '20px' }}>
        <h3>⚠️ Edge Cases & Gotchas</h3>

        <div style={{ background: '#f8d7da', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>1. Function Reference vs Function Call</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Calls function immediately on render
<button onClick={handleClick()}>Click</button>

// ✅ CORRECT - Passes function reference
<button onClick={handleClick}>Click</button>

// ✅ CORRECT - Arrow function to call later
<button onClick={() => handleClick()}>Click</button>

// ✅ CORRECT - With parameters
<button onClick={() => handleClick(param)}>Click</button>`}
          </code>
        </div>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>2. Synthetic Events (Can't Access Async)</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Event pooled, properties null async
function handleClick(e) {
  setTimeout(() => {
    console.log(e.target); // null!
  }, 100);
}

// ✅ CORRECT - Persist event or extract value
function handleClick(e) {
  e.persist(); // Keep synthetic event
  // OR
  const value = e.target.value; // Extract immediately
  setTimeout(() => {
    console.log(value); // Works!
  }, 100);
}`}
          </code>
          <p><strong>Note:</strong> In React 17+, event pooling is removed, but it's still good practice!</p>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>3. preventDefault() and stopPropagation()</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// preventDefault() - Stop default browser behavior
<form onSubmit={(e) => {
  e.preventDefault(); // Don't reload page
  // Handle form
}}>

// stopPropagation() - Stop event bubbling
<button onClick={(e) => {
  e.stopPropagation(); // Don't trigger parent handlers
}}>

// Can't return false like in vanilla JS or jQuery!
// ❌ This doesn't work in React
<a href="#" onClick={() => false}>Link</a>
// ✅ Must use preventDefault
<a href="#" onClick={(e) => e.preventDefault()}>Link</a>`}
          </code>
        </div>

        <div style={{ background: '#d4edda', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>4. Event Handler Naming Convention</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// Convention: handle[EventName] or handle[ComponentName][EventName]
function handleClick() { }
function handleSubmit() { }
function handleChange() { }
function handleButtonClick() { }
function handleFormSubmit() { }`}
          </code>
        </div>

        <div style={{ background: '#ffe6f0', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>5. Passive Event Listeners</h4>
          <p>React doesn't support passive event listeners directly in props.</p>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// For passive listeners, use useEffect + addEventListener
useEffect(() => {
  const handler = (e) => { /* ... */ };
  window.addEventListener('scroll', handler, { passive: true });
  return () => window.removeEventListener('scroll', handler);
}, []);`}
          </code>
        </div>

        <div style={{ background: '#f0e6ff', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>6. Event Delegation</h4>
          <p>React uses event delegation automatically (attaches to root)!</p>
          <p>In React 17+, events are attached to root container, not document.</p>
          <p>This means React's event system is separate from DOM events.</p>
        </div>
      </section>
    </div>
  );
}
