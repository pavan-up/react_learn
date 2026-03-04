/**
 * CONDITIONAL RENDERING
 * ====================
 * Conditionally display components or elements based on logic
 * 
 * METHODS:
 * 1. if/else statements (outside JSX)
 * 2. Ternary operator (condition ? true : false)
 * 3. Logical AND (&&) operator
 * 4. Logical OR (||) operator
 * 5. switch statements (outside JSX)
 * 6. Immediately Invoked Function Expression (IIFE)
 * 
 * EDGE CASES & GOTCHAS:
 * 1. 0 is falsy but renders! Use count > 0 instead of count &&
 * 2. Empty string is falsy and doesn't render
 * 3. null/undefined/false don't render
 * 4. Can't return multiple elements in ternary without wrapper
 * 5. && operator returns the value, not boolean
 */

import { useState } from 'react';

export default function ConditionalRendering() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('guest'); // 'guest', 'user', 'admin'
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([]);

  // Method 1: if/else (outside JSX, with early return)
  function GreetingWithIf({ isLoggedIn }) {
    if (isLoggedIn) {
      return <h3>Welcome back!</h3>;
    }
    return <h3>Please sign in.</h3>;
  }

  // Method 2: if/else with variable
  function GreetingWithVariable({ isLoggedIn }) {
    let message;
    if (isLoggedIn) {
      message = <h3>Welcome back! (variable approach)</h3>;
    } else {
      message = <h3>Please sign in. (variable approach)</h3>;
    }
    return message;
  }

  return (
    <div className="example-container">
      <h1>06 - Conditional Rendering</h1>

      <section style={{ padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
        <h2>Control Panel</h2>
        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
          {isLoggedIn ? 'Logout' : 'Login'}
        </button>
        <p>Status: {isLoggedIn ? 'Logged In' : 'Logged Out'}</p>

        <div style={{ marginTop: '15px' }}>
          <label>Role: </label>
          <select value={userRole} onChange={(e) => setUserRole(e.target.value)}>
            <option value="guest">Guest</option>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div style={{ marginTop: '15px' }}>
          <button onClick={() => setCount(count + 1)}>+</button>
          <button onClick={() => setCount(count - 1)}>-</button>
          <button onClick={() => setCount(0)}>Reset</button>
          <span style={{ margin: '0 10px' }}>Count: {count}</span>
        </div>
      </section>

      {/* Method 1: if/else outside JSX */}
      <section style={{ padding: '15px', background: '#e3f2fd', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Method 1: if/else (Component)</h2>
        <GreetingWithIf isLoggedIn={isLoggedIn} />
        <GreetingWithVariable isLoggedIn={isLoggedIn} />
      </section>

      {/* Method 2: Ternary operator */}
      <section style={{ padding: '15px', background: '#f3e5f5', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Method 2: Ternary Operator (? :)</h2>
        {isLoggedIn ? (
          <p style={{ color: 'green' }}>✅ You are logged in</p>
        ) : (
          <p style={{ color: 'red' }}>❌ You are logged out</p>
        )}

        <div style={{ marginTop: '10px' }}>
          {count > 0 ? (
            <p style={{ color: 'blue' }}>Count is positive: {count}</p>
          ) : count < 0 ? (
            <p style={{ color: 'orange' }}>Count is negative: {count}</p>
          ) : (
            <p style={{ color: 'gray' }}>Count is zero</p>
          )}
        </div>
      </section>

      {/* Method 3: Logical AND (&&) */}
      <section style={{ padding: '15px', background: '#e8f5e9', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Method 3: Logical AND (&&)</h2>
        {isLoggedIn && <p>This only shows when logged in</p>}
        {!isLoggedIn && <p>This only shows when logged out</p>}
        
        {/* ⚠️ DANGEROUS with numbers! */}
        <div style={{ marginTop: '10px', padding: '10px', background: '#fff3cd' }}>
          <h4>⚠️ Danger Zone: && with count</h4>
          <p>Current count: {count}</p>
          {/* This will show "0" when count is 0! */}
          <p>Using && with count: {count && <span>Count is {count}</span>}</p>
          {/* Better approach */}
          <p>Better: {count > 0 && <span>Count is {count}</span>}</p>
        </div>
      </section>

      {/* Method 4: switch statement */}
      <section style={{ padding: '15px', background: '#fff3e0', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Method 4: Switch Statement (IIFE)</h2>
        {(() => {
          switch (userRole) {
            case 'admin':
              return (
                <div style={{ background: '#c8e6c9', padding: '10px' }}>
                  <h3>👑 Admin Panel</h3>
                  <p>You have full access!</p>
                </div>
              );
            case 'user':
              return (
                <div style={{ background: '#b3e5fc', padding: '10px' }}>
                  <h3>👤 User Dashboard</h3>
                  <p>Welcome, user!</p>
                </div>
              );
            case 'guest':
            default:
              return (
                <div style={{ background: '#ffccbc', padding: '10px' }}>
                  <h3>👋 Guest View</h3>
                  <p>Limited access. Please sign up!</p>
                </div>
              );
          }
        })()}
      </section>

      {/* Complex conditions */}
      <section style={{ padding: '15px', background: '#fce4ec', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Complex Conditions</h2>
        
        {isLoggedIn && userRole === 'admin' && (
          <div style={{ background: '#fff59d', padding: '10px' }}>
            <strong>Multiple conditions:</strong> Logged in AND admin
          </div>
        )}

        {(userRole === 'admin' || userRole === 'user') && (
          <p>This shows for both admin and user roles</p>
        )}
      </section>

      {/* Edge cases section */}
      <section className="edge-case" style={{ marginTop: '20px' }}>
        <h3>⚠️ Edge Cases & Common Traps</h3>

        <div style={{ background: '#f8d7da', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>1. The "Zero Problem" with &&</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px', marginBottom: '10px' }}>
{`// ❌ BAD - Shows "0" instead of nothing
{count && <div>Count: {count}</div>}

// ✅ GOOD - Explicit comparison
{count > 0 && <div>Count: {count}</div>}
{count !== 0 && <div>Count: {count}</div>}
{Boolean(count) && <div>Count: {count}</div>}
{!!count && <div>Count: {count}</div>}`}
          </code>
          <p>Demo with count = {count}:</p>
          <p>Bad: {count && <span>Shows this</span>} ← Will show "0"!</p>
          <p>Good: {count > 0 && <span>Shows this</span>} ← Nothing when 0</p>
        </div>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>2. Empty String is Falsy</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`const name = "";\n
{name && <p>Hello {name}</p>}  // Renders nothing\n
{name || <p>Please enter name</p>}  // Shows fallback`}
          </code>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>3. null vs undefined vs false</h4>
          <p>null: {null} (nothing)</p>
          <p>undefined: {undefined} (nothing)</p>
          <p>false: {false} (nothing)</p>
          <p>true: {true} (nothing)</p>
          <p>All render nothing, but can be used in conditions!</p>
        </div>

        <div style={{ background: '#d4edda', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>4. Multiple Elements in Ternary</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ ERROR - No wrapper
{condition ? <h1>Title</h1><p>Text</p> : null}

// ✅ CORRECT - Wrapped in fragment or div  
{condition ? (
  <>
    <h1>Title</h1>
    <p>Text</p>
  </>
) : null}`}
          </code>
        </div>

        <div style={{ background: '#ffe6f0', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>5. && Returns the Value</h4>
          <p>The && operator doesn't return true/false, it returns the value!</p>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// This will render "Hello" not "true"
{"abc" && "Hello"}  // → "Hello"

// This will render 0
{0 && "Hello"}  // → 0  (That's why it shows!)`}
          </code>
          <p>Demo: {"abc" && "This text shows"}</p>
          <p>Demo with 0: {0 && "This won't show, but 0 will"}</p>
        </div>

        <div style={{ background: '#f0e6ff', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>6. Nullish Coalescing vs OR</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// || treats 0 and "" as falsy
const count = 0;
count || "default"  // → "default"

// ?? only treats null/undefined as nullish
count ?? "default"  // → 0`}
          </code>
          <p>count = {count}</p>
          <p>Using ||: {count || "fallback"}</p>
          <p>Using ??: {count ?? "fallback"}</p>
        </div>
      </section>
    </div>
  );
}
