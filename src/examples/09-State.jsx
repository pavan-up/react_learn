/**
 * UPDATING THE SCREEN (State)
 * ============================
 * Regular variables don't trigger re-renders. Use useState!
 * 
 * KEY CONCEPTS:
 * 1. Regular variables don't persist between renders
 * 2. Changing regular variables doesn't trigger re-renders
 * 3. useState() returns [value, setter]
 * 4. State is isolated per component instance
 * 5. State updates are asynchronous
 * 
 * EDGE CASES & GOTCHAS:
 * 1. State updates are asynchronous (batched)
 * 2. setState with same value doesn't re-render (Object.is comparison)
 * 3. Can't call hooks conditionally or in loops
 * 4. Mutating state directly doesn't work (must create new reference)
 * 5. Functional updates for dependent state changes
 * 6. State is snapshot - closures capture old state
 */

import { useState } from 'react';

export default function UpdatingScreen() {
  // Regular variable (won't work!)
  let regularCount = 0;
  
  // State variable (works!)
  const [stateCount, setStateCount] = useState(0);
  const [name, setName] = useState('');
  const [isVisible, setIsVisible] = useState(true);

  // Object state
  const [person, setPerson] = useState({
    name: 'Alice',
    age: 25,
    city: 'NYC'
  });

  // Array state
  const [items, setItems] = useState(['Apple', 'Banana']);

  function incrementRegular() {
    regularCount++; // This increments, but doesn't re-render!
    console.log('Regular count:', regularCount);
  }

  function incrementState() {
    setStateCount(stateCount + 1); // Triggers re-render!
  }

  function incrementStateThreeTimes() {
    // ❌ WRONG - All use the same snapshot value - batch processing
    setStateCount(stateCount + 1);
    setStateCount(stateCount + 1);
    setStateCount(stateCount + 1);
    // Result: only increments by 1!
  }

  function incrementStateThreeTimesCorrect() {
    // ✅ CORRECT - Use functional updates
    setStateCount(c => c + 1);
    setStateCount(c => c + 1);
    setStateCount(c => c + 1);
    // Result: increments by 3!
  }

  function updatePerson() {
    // ❌ WRONG - Mutating state directly
    // person.age = 26; // Doesn't trigger re-render!
    
    // ✅ CORRECT - Create new object
    setPerson({
      ...person,
      age: person.age + 1
    });
  }

  function addItem() {
    // ❌ WRONG - Mutating array
    // items.push('Orange'); // Doesn't work!
    
    // ✅ CORRECT - Create new array
    setItems([...items, `Item ${items.length + 1}`]);
  }

  return (
    <div className="example-container">
      <h1>09 - Updating the Screen (State)</h1>

      <section style={{ padding: '15px', background: '#f8d7da', borderRadius: '8px' }}>
        <h2>❌ Regular Variable (Doesn't Work)</h2>
        <p>Regular Count: {regularCount}</p>
        <button onClick={incrementRegular}>
          Increment Regular (Check console)
        </button>
        <p style={{ fontSize: '12px', marginTop: '10px' }}>
          The variable increments (check console), but the UI doesn't update!
        </p>
      </section>

      <section style={{ padding: '15px', background: '#d4edda', borderRadius: '8px', marginTop: '20px' }}>
        <h2>✅ State Variable (Works!)</h2>
        <p>State Count: {stateCount}</p>
        <button onClick={incrementState}>
          Increment State
        </button>
        <p style={{ fontSize: '12px', marginTop: '10px' }}>
          State changes trigger re-renders and update the UI!
        </p>
      </section>

      <section style={{ padding: '15px', background: '#fff3cd', borderRadius: '8px', marginTop: '20px' }}>
        <h2>⚠️ Async State Updates (Batching)</h2>
        <p>Count: {stateCount}</p>
        <button onClick={incrementStateThreeTimes}>
          Increment 3 Times (Wrong Way)
        </button>
        <button onClick={incrementStateThreeTimesCorrect} style={{ marginLeft: '10px' }}>
          Increment 3 Times (Correct Way)
        </button>
        <div style={{ marginTop: '10px', background: '#fff', padding: '10px', borderRadius: '5px' }}>
          <strong>Explanation:</strong>
          <p style={{ fontSize: '14px' }}>
            Wrong way: All updates use the same stateCount value (snapshot) → only +1
            <br />
            Correct way: Functional updates use the latest value → +3
          </p>
        </div>
      </section>

      <section style={{ padding: '15px', background: '#e3f2fd', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Object State (Immutability)</h2>
        <div>
          <p>Name: {person.name}</p>
          <p>Age: {person.age}</p>
          <p>City: {person.city}</p>
        </div>
        <button onClick={updatePerson}>
          Increment Age
        </button>
        <button 
          onClick={() => setPerson({ ...person, city: 'LA' })}
          style={{ marginLeft: '10px' }}
        >
          Move to LA
        </button>
        <button 
          onClick={() => setPerson({ ...person, name: 'Bob' })}
          style={{ marginLeft: '10px' }}
        >
          Change Name
        </button>
      </section>

      <section style={{ padding: '15px', background: '#f3e5f5', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Array State (Immutability)</h2>
        <ul>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        <button onClick={addItem}>
          Add Item
        </button>
        <button 
          onClick={() => setItems(items.slice(0, -1))}
          style={{ marginLeft: '10px' }}
          disabled={items.length === 0}
        >
          Remove Last
        </button>
        <button 
          onClick={() => setItems([])}
          style={{ marginLeft: '10px' }}
        >
          Clear All
        </button>
      </section>

      <section style={{ padding: '15px', background: '#e8f5e9', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Input with State</h2>
        <input 
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type your name"
          style={{ padding: '5px', width: '200px' }}
        />
        <p>Hello, {name || 'stranger'}!</p>
      </section>

      <section style={{ padding: '15px', background: '#fff3e0', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Conditional Visibility</h2>
        <button onClick={() => setIsVisible(!isVisible)}>
          {isVisible ? 'Hide' : 'Show'} Message
        </button>
        {isVisible && (
          <p style={{ marginTop: '10px', padding: '10px', background: '#ffe0b2', borderRadius: '5px' }}>
            This message can be toggled using state!
          </p>
        )}
      </section>

      <section style={{ padding: '15px', background: '#fce4ec', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Multiple Component Instances</h2>
        <p>Each component has its own isolated state:</p>
        <Counter />
        <Counter />
        <Counter />
        <p style={{ fontSize: '12px', marginTop: '10px', color: '#666' }}>
          Notice: Each counter is independent!
        </p>
      </section>

      <section className="edge-case" style={{ marginTop: '20px' }}>
        <h3>⚠️ State Edge Cases & Gotchas</h3>

        <div style={{ background: '#f8d7da', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>1. State Updates are Asynchronous</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Reading state immediately after setting
setCount(count + 1);
console.log(count); // Still shows old value!

// ✅ CORRECT - Use useEffect to react to state changes
useEffect(() => {
  console.log(count); // Now shows new value
}, [count]);`}
          </code>
        </div>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>2. Same Value Doesn't Re-render</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// Setting the same value (Object.is comparison)
setCount(5);
setCount(5); // Doesn't trigger re-render!

// For objects, same reference = no re-render
const obj = { name: 'Alice' };
setPerson(obj);
setPerson(obj); // Doesn't re-render!`}
          </code>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>3. Hooks Rules</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Conditional hook
if (condition) {
  const [count, setCount] = useState(0);
}

// ❌ WRONG - Hook in loop
for (let i = 0; i < 5; i++) {
  const [count, setCount] = useState(0);
}

// ✅ CORRECT - Top level only
const [count, setCount] = useState(0);
if (condition) {
  // Use the state here
}`}
          </code>
        </div>

        <div style={{ background: '#d4edda', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>4. Mutating State (DON'T!)</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Direct mutation
person.age = 26;
setPerson(person); // Same reference, won't re-render!

items.push('new');
setItems(items); // Same reference, won't re-render!

// ✅ CORRECT - Create new reference
setPerson({ ...person, age: 26 });
setItems([...items, 'new']);`}
          </code>
        </div>

        <div style={{ background: '#ffe6f0', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>5. State is a Snapshot (Closures)</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// State value is captured in closures
const [count, setCount] = useState(0);

function handleClick() {
  setCount(count + 1);
  setTimeout(() => {
    // Uses the count value when handleClick was called!
    console.log(count); // Old value!
  }, 3000);
}

// ✅ To get latest: use functional update
setCount(c => {
  console.log(c); // Latest value
  return c + 1;
});`}
          </code>
        </div>

        <div style={{ background: '#f0e6ff', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>6. Initial State Function</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Expensive calculation runs every render
const [data, setData] = useState(expensiveCalculation());

// ✅ CORRECT - Function only runs once
const [data, setData] = useState(() => expensiveCalculation());

// The function form is only used for the initial value!`}
          </code>
        </div>
      </section>
    </div>
  );
}

// Separate component to demonstrate state isolation
function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div style={{ 
      display: 'inline-block',
      border: '2px solid #4CAF50',
      padding: '10px',
      margin: '5px',
      borderRadius: '8px'
    }}>
      <button onClick={() => setCount(count + 1)}>
        Count: {count}
      </button>
    </div>
  );
}
