/**
 * useState HOOK
 * =============
 * The most fundamental hook for managing component state
 * 
 * SYNTAX: const [state, setState] = useState(initialValue)
 * 
 * KEY CONCEPTS:
 * 1. Returns array: [current state, setter function]
 * 2. State persists between re-renders
 * 3. Setting state triggers re-render
 * 4. State updates may be asynchronous/batched
 * 5. Setter can take value or updater function
 * 
 * WHEN TO USE:
 * ✅ Component needs to remember values between renders
 * ✅ Triggering re-renders when data changes
 * ✅ Simple, independent state values
 * ✅ User interactions (forms, toggles, counters)
 * 
 * WHEN NOT TO USE:
 * ❌ Derived values (use regular variables or useMemo)
 * ❌ Values that don't affect rendering (use useRef)
 * ❌ Complex state with multiple sub-values (consider useReducer)
 * ❌ Global state across many components (use Context or state management)
 * 
 * EDGE CASES & GOTCHAS:
 * 1. State updates are asynchronous - can't read immediately after setting
 * 2. Functional updates for state based on previous state
 * 3. Initial state function runs only once (lazy initialization)
 * 4. Object/array state must be replaced, not mutated
 * 5. Batching: multiple setStates in same event handler batch together
 * 6. useState with objects requires spreading {...prev, newProp}
 */

import { useState } from 'react';

export default function UseStateExample() {
  // Basic usage
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [isActive, setIsActive] = useState(false);

  // Array state
  const [items, setItems] = useState(['Apple', 'Banana', 'Orange']);

  // Object state
  const [user, setUser] = useState({
    firstName: 'John',
    lastName: 'Doe',
    age: 25,
    email: 'john@example.com'
  });

  // Lazy initialization (runs only once, not on every render)
  const [expensiveValue] = useState(() => {
    console.log('🔵 Lazy initialization - runs only once!');
    return Array.from({ length: 1000 }, (_, i) => i).reduce((a, b) => a + b, 0);
  });

  // State for demonstrating async updates
  const [asyncDemo, setAsyncDemo] = useState(0);

  return (
    <div className="example-container">
      <h1>09 - useState Hook</h1>

      <section style={{ padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
        <h2>Basic State (Numbers, Strings, Booleans)</h2>
        
        <div style={{ marginBottom: '15px' }}>
          <h3>Counter: {count}</h3>
          <button onClick={() => setCount(count + 1)}>Increment</button>
          <button onClick={() => setCount(count - 1)} style={{ marginLeft: '10px' }}>
            Decrement
          </button>
          <button onClick={() => setCount(0)} style={{ marginLeft: '10px' }}>
            Reset
          </button>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <h3>Name Input</h3>
          <input 
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            style={{ padding: '5px', width: '200px' }}
          />
          <p>Hello, {name || 'stranger'}!</p>
        </div>

        <div>
          <h3>Toggle: {isActive ? '✅ Active' : '❌ Inactive'}</h3>
          <button onClick={() => setIsActive(!isActive)}>
            Toggle
          </button>
          <button onClick={() => setIsActive(prev => !prev)} style={{ marginLeft: '10px' }}>
            Toggle (Functional Update)
          </button>
        </div>
      </section>

      <section style={{ padding: '15px', background: '#e3f2fd', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Array State</h2>
        
        <ul>
          {items.map((item, index) => (
            <li key={index}>
              {item}
              <button 
                onClick={() => setItems(items.filter((_, i) => i !== index))}
                style={{ marginLeft: '10px', fontSize: '12px' }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: '10px' }}>
          <button onClick={() => setItems([...items, `Item ${items.length + 1}`])}>
            Add Item
          </button>
          <button 
            onClick={() => setItems([...items].sort())}
            style={{ marginLeft: '10px' }}
          >
            Sort
          </button>
          <button 
            onClick={() => setItems([])}
            style={{ marginLeft: '10px' }}
          >
            Clear All
          </button>
        </div>
      </section>

      <section style={{ padding: '15px', background: '#f3e5f5', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Object State</h2>
        
        <div style={{ background: '#fff', padding: '10px', borderRadius: '5px', marginBottom: '10px' }}>
          <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>
          <p><strong>Age:</strong> {user.age}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>

        <div>
          <input 
            type="text"
            placeholder="First Name"
            value={user.firstName}
            onChange={(e) => setUser({ ...user, firstName: e.target.value })}
            style={{ margin: '5px', padding: '5px' }}
          />
          <input 
            type="text"
            placeholder="Last Name"
            value={user.lastName}
            onChange={(e) => setUser({ ...user, lastName: e.target.value })}
            style={{ margin: '5px', padding: '5px' }}
          />
          <input 
            type="number"
            placeholder="Age"
            value={user.age}
            onChange={(e) => setUser({ ...user, age: Number(e.target.value) })}
            style={{ margin: '5px', padding: '5px', width: '80px' }}
          />
        </div>

        <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
          ⚠️ Always spread previous state: {'{...user, newProp}'} or use updater function
        </p>
      </section>

      <section style={{ padding: '15px', background: '#e8f5e9', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Lazy Initialization (Performance)</h2>
        
        <p>Expensive calculation result (computed once): <strong>{expensiveValue}</strong></p>
        
        <code style={{ display: 'block', background: '#fff', padding: '10px', marginTop: '10px' }}>
{`// ❌ BAD - Runs expensive function on every render
const [value] = useState(expensiveCalculation());

// ✅ GOOD - Runs only once on initial render
const [value] = useState(() => expensiveCalculation());`}
        </code>
      </section>

      <section style={{ padding: '15px', background: '#fff3e0', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Functional Updates</h2>
        
        <p>Counter: {asyncDemo}</p>
        
        <button onClick={() => {
          // ❌ BAD - Uses stale state value (all three use initial value)
          setAsyncDemo(asyncDemo + 1);
          setAsyncDemo(asyncDemo + 1);
          setAsyncDemo(asyncDemo + 1);
        }}>
          Increment 3x (Wrong Way - adds only 1)
        </button>

        <button onClick={() => {
          // ✅ GOOD - Uses previous state
          setAsyncDemo(prev => prev + 1);
          setAsyncDemo(prev => prev + 1);
          setAsyncDemo(prev => prev + 1);
        }} style={{ marginLeft: '10px' }}>
          Increment 3x (Correct Way - adds 3)
        </button>

        <button onClick={() => setAsyncDemo(0)} style={{ marginLeft: '10px' }}>
          Reset
        </button>

        <code style={{ display: 'block', background: '#fff', padding: '10px', marginTop: '10px' }}>
{`// Use functional updates when:
// 1. New state depends on previous state
// 2. Multiple state updates in same handler
// 3. State update in callback/event handler

setState(prev => prev + 1);  // ✅ Always safe
setState(count + 1);         // ❌ May use stale value`}
        </code>
      </section>

      <section className="edge-case" style={{ marginTop: '20px' }}>
        <h3>⚠️ Edge Cases, Common Mistakes & Best Practices</h3>

        <div style={{ background: '#f8d7da', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>1. Don't Mutate State Directly</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Direct mutation doesn't trigger re-render
const [user, setUser] = useState({ name: 'John' });
user.name = 'Jane';  // DOESN'T WORK!

// ❌ WRONG - Mutate then set (still refers to same object)
user.name = 'Jane';
setUser(user);  // React won't detect change!

// ✅ CORRECT - Create new object
setUser({ ...user, name: 'Jane' });
setUser(prev => ({ ...prev, name: 'Jane' }));

// Arrays:
// ❌ WRONG
items.push('new');
setItems(items);

// ✅ CORRECT
setItems([...items, 'new']);
setItems(prev => [...prev, 'new']);`}
          </code>
        </div>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>2. State Updates Are Asynchronous</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Can't read immediately
setCount(5);
console.log(count);  // Still old value!

// ✅ CORRECT - Use effect or next render
setCount(5);
// In next render, count will be 5

// OR for immediate logging:
const newCount = 5;
setCount(newCount);
console.log(newCount);  // Logs 5`}
          </code>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>3. State Batching (React 18+)</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// React batches multiple setState calls in event handlers
function handleClick() {
  setCount(c => c + 1);
  setName('John');
  setActive(true);
  // ✅ Only ONE re-render for all three!
}

// React 18+: Also batches in async functions, timeouts
setTimeout(() => {
  setCount(c => c + 1);
  setName('John');
  // ✅ Batched even in timeout!
}, 1000);

// To force separate renders (rare):
import { flushSync } from 'react-dom';
flushSync(() => setCount(1));  // Renders
flushSync(() => setName('x'));  // Renders again`}
          </code>
        </div>

        <div style={{ background: '#d4edda', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>4. Initial State Runs Every Render (Without Function)</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ EXPENSIVE - localStorage read on every render
const [data] = useState(JSON.parse(localStorage.getItem('data')));

// ✅ EFFICIENT - Read only once
const [data] = useState(() => 
  JSON.parse(localStorage.getItem('data'))
);

// Same for expensive calculations:
const [list] = useState(() => {
  const data = expensiveProcess();
  return data.filter(x => x.active);
});`}
          </code>
        </div>

        <div style={{ background: '#ffe6f0', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>5. State Doesn't Merge Objects (Unlike Class Components)</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`const [state, setState] = useState({ 
  name: 'John', 
  age: 25 
});

// ❌ WRONG - Replaces entire object
setState({ age: 26 });
// Result: { age: 26 }  (name is gone!)

// ✅ CORRECT - Spread previous state
setState({ ...state, age: 26 });
setState(prev => ({ ...prev, age: 26 }));
// Result: { name: 'John', age: 26 }`}
          </code>
        </div>

        <div style={{ background: '#f0e6ff', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>6. useState vs useRef - When to Use Which?</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ✅ useState: Value affects rendering
const [count, setCount] = useState(0);
return <div>{count}</div>;  // Re-renders when count changes

// ✅ useRef: Value doesn't affect rendering
const countRef = useRef(0);
countRef.current++;  // No re-render!

// Use useState for: UI state, form inputs, toggles
// Use useRef for: DOM refs, timers, previous values, counters you don't display`}
          </code>
        </div>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>7. Derived State Anti-Pattern</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ ANTI-PATTERN - Storing derived values
const [firstName, setFirstName] = useState('John');
const [lastName, setLastName] = useState('Doe');
const [fullName, setFullName] = useState('John Doe');  // BAD!

// Need to keep fullName in sync - error-prone!
function updateFirstName(name) {
  setFirstName(name);
  setFullName(name + ' ' + lastName);  // Easy to forget!
}

// ✅ CORRECT - Calculate during render
const [firstName, setFirstName] = useState('John');
const [lastName, setLastName] = useState('Doe');
const fullName = firstName + ' ' + lastName;  // Simple!

// Or use useMemo for expensive calculations:
const fullName = useMemo(
  () => expensiveFormat(firstName, lastName),
  [firstName, lastName]
);`}
          </code>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>8. Best Practices Summary</h4>
          <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
            <li>✅ Use functional updates when new state depends on old state</li>
            <li>✅ Use lazy initialization for expensive initial values</li>
            <li>✅ Keep state minimal - derive values when possible</li>
            <li>✅ Colocate state close to where it's used</li>
            <li>✅ Use multiple useState calls for independent values</li>
            <li>✅ Consider useReducer for complex state logic</li>
            <li>❌ Don't store props in state (anti-pattern)</li>
            <li>❌ Don't duplicate state that can be derived</li>
            <li>❌ Don't use state for values that don't affect rendering</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
