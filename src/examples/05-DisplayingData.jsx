/**
 * DISPLAYING DATA
 * ===============
 * React lets you display data using curly braces { }
 * 
 * KEY CONCEPTS:
 * 1. Curly braces let you "escape" into JavaScript
 * 2. You can use them in JSX content and attributes
 * 3. Only expressions allowed (no statements!)
 * 
 * EDGE CASES & GOTCHAS:
 * 1. Objects can't be rendered directly (will throw error)
 * 2. Arrays are joined automatically (no commas!)
 * 3. false/null/undefined render nothing, but 0 renders
 * 4. Functions aren't rendered (but function calls can return JSX)
 * 5. Date objects must be converted to strings
 */

import { useState } from 'react';

const user = {
  name: 'Hedy Lamarr',
  imageUrl: 'https://i.pravatar.cc/150?img=10',
  imageSize: 90,
  profession: 'Actress and Inventor',
  inventions: ['Frequency Hopping', 'Spread Spectrum Technology'],
  stats: {
    movies: 30,
    patents: 3,
    awards: 5
  }
};

export default function DisplayingData() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // JavaScript expressions that work in JSX
  const currentYear = new Date().getFullYear();
  const greeting = 'Hello';
  const numbers = [1, 2, 3, 4, 5];
  
  return (
    <div className="example-container">
      <h1>05 - Displaying Data</h1>

      <section style={{ padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
        <h2>Basic Data Display</h2>
        
        {/* String */}
        <p>String: {user.name}</p>
        
        {/* Number */}
        <p>Number: {user.imageSize}</p>
        
        {/* Expression */}
        <p>Expression: {2 + 2}</p>
        <p>Current Year: {currentYear}</p>
        
        {/* Variable */}
        <p>Variable: {greeting}, {user.name}!</p>
      </section>

      <section style={{ padding: '15px', background: '#f5f5f5', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Curly Braces in Attributes</h2>
        
        <img 
          src={user.imageUrl}
          alt={user.name}
          width={user.imageSize}
          height={user.imageSize}
          style={{ borderRadius: '50%' }}
        />
        
        <p>The src, alt, and size attributes use curly braces for dynamic values</p>
      </section>

      <section style={{ padding: '15px', background: '#f5f5f5', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Complex Expressions</h2>
        
        {/* Method call */}
        <p>Uppercase: {user.name.toUpperCase()}</p>
        
        {/* Ternary operator */}
        <p>Status: {count > 5 ? 'High' : 'Low'}</p>
        
        {/* Template literal */}
        <p>{`${user.name} is a ${user.profession}`}</p>
        
        {/* Array access */}
        <p>First invention: {user.inventions[0]}</p>
        
        {/* Object access */}
        <p>Movies: {user.stats.movies}</p>
      </section>

      <section style={{ padding: '15px', background: '#f5f5f5', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Arrays Display Automatically</h2>
        
        {/* Arrays are automatically joined */}
        <p>Numbers: {numbers}</p>
        <p>Inventions: {user.inventions}</p>
        
        <p style={{ color: 'red' }}>
          ⚠️ Notice: No commas between items! Arrays join without separators.
        </p>
      </section>

      <section style={{ padding: '15px', background: '#fff3cd', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Interactive Data (State)</h2>
        
        <div style={{ marginBottom: '15px' }}>
          <button onClick={() => setCount(count + 1)}>
            Increment
          </button>
          <button onClick={() => setCount(count - 1)} style={{ marginLeft: '10px' }}>
            Decrement
          </button>
          <p>Count: {count}</p>
        </div>

        <div>
          <input 
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type something..."
            style={{ padding: '5px', width: '200px' }}
          />
          <p>You typed: {text}</p>
          <p>Length: {text.length}</p>
          <p>Uppercase: {text.toUpperCase()}</p>
        </div>
      </section>

      <section className="edge-case" style={{ marginTop: '20px' }}>
        <h3>⚠️ Edge Cases & Common Mistakes</h3>

        <div style={{ background: '#f8d7da', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>1. Objects Can't Be Rendered Directly</h4>
          <p>This works: {JSON.stringify(user.stats)}</p>
          <p style={{ color: 'red' }}>
            {/* This would ERROR: {user.stats} */}
            ❌ Trying to render {'{user.stats}'} directly would throw an error!
          </p>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
            {`// ❌ ERROR: Objects are not valid as a React child\n<p>{user.stats}</p>\n\n// ✅ CORRECT: Convert to string or access properties\n<p>{JSON.stringify(user.stats)}</p>\n<p>{user.stats.movies}</p>`}
          </code>
        </div>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>2. Falsy Values Render Differently</h4>
          <p>false: "{false}" (renders nothing)</p>
          <p>null: "{null}" (renders nothing)</p>
          <p>undefined: "{undefined}" (renders nothing)</p>
          <p>0: "{0}" (renders the zero!)</p>
          <p>Empty string: "{''}" (renders nothing)</p>
          <p>NaN: "{NaN}" (renders nothing in React 18+)</p>
          
          <p style={{ color: 'red', marginTop: '10px' }}>
            ⚠️ TRAP: {'{count && <div>Count: {count}</div>}'} will show "0" if count is 0!
          </p>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ BAD - Shows "0" when count is 0
{count && <div>Count: {count}</div>}

// ✅ GOOD - Explicit boolean check
{count > 0 && <div>Count: {count}</div>}
{Boolean(count) && <div>Count: {count}</div>}`}
          </code>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>3. Date Objects Need Conversion</h4>
          <p>Date string: {new Date().toLocaleString()}</p>
          <p>ISO format: {new Date().toISOString()}</p>
          {/* <p>Error format: {new Date()}</p> */}
          <p style={{ color: 'red' }}>
            ❌ Direct Date object: {'{new Date()}'} would show long string
          </p>
        </div>

        <div style={{ background: '#d4edda', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>4. Functions vs Function Calls</h4>
          <p>Function call result: {(() => 'I am returned from a function!')()}</p>
          <p style={{ color: 'red' }}>
            ❌ Function itself: {'{() => "text"}'} renders nothing
          </p>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ Renders nothing - just the function reference
{() => <div>Hello</div>}

// ✅ Function CALL - renders the result
{(() => <div>Hello</div>)()}`}
          </code>
        </div>

        <div style={{ background: '#ffe6f0', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>5. Special Characters in Strings</h4>
          <p>HTML Entities: &lt; &gt; &amp; are automatically escaped</p>
          <p>Raw string: {'<script>alert("XSS")</script>'}</p>
          <p>React escapes strings for XSS protection!</p>
        </div>

        <div style={{ background: '#f0e6ff', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>6. No Statements, Only Expressions</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ Can't use if statements
{if (true) { <div>Hi</div> }}

// ✅ Use ternary or logical operators
{true ? <div>Hi</div> : null}
{true && <div>Hi</div>}

// ❌ Can't use for loops
{for (let i=0; i<5; i++) <div>{i}</div>}

// ✅ Use map
{[0,1,2,3,4].map(i => <div key={i}>{i}</div>)}`}
          </code>
        </div>
      </section>
    </div>
  );
}
