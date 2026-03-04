/**
 * COMPREHENSIVE HOOKS GUIDE
 * =========================
 * Deep dive into all React hooks with pros, cons, common mistakes, and misconceptions
 * 
 * This file contains detailed information beyond the interactive examples
 */

import { useState } from 'react';

export default function HooksGuide() {
  const [activeSection, setActiveSection] = useState('useState');

  const sections = {
    useState: <UseStateGuide />,
    useEffect: <UseEffectGuide />,
    useRef: <UseRefGuide />,
    useMemo: <UseMemoGuide />,
    useCallback: <UseCallbackGuide />,
    useReducer: <UseReducerGuide />,
    useContext: <UseContextGuide />,
    customHooks: <CustomHooksGuide />,
  };

  return (
    <div className="example-container">
      <h1>Comprehensive Hooks Guide</h1>

      <nav style={{ 
        display: 'flex', 
        gap: '10px', 
        flexWrap: 'wrap',
        marginBottom: '30px',
        padding: '20px',
        background: '#f5f5f5',
        borderRadius: '8px'
      }}>
        {Object.keys(sections).map(key => (
          <button
            key={key}
            onClick={() => setActiveSection(key)}
            style={{
              padding: '10px 20px',
              background: activeSection === key ? '#667eea' : '#fff',
              color: activeSection === key ? '#fff' : '#333',
              border: activeSection === key ? 'none' : '2px solid #ddd',
              borderRadius: '5px',
              fontWeight: activeSection === key ? 'bold' : 'normal'
            }}
          >
            {key}
          </button>
        ))}
      </nav>

      {sections[activeSection]}
    </div>
  );
}

// ============================================================================
// useState GUIDE
// ============================================================================
function UseStateGuide() {
  return (
    <div>
      <h2>📌 useState Hook - Complete Guide</h2>

      <Section title="Overview" color="#e3f2fd">
        <p><strong>Purpose:</strong> Add state to functional components</p>
        <p><strong>Signature:</strong> <code>const [state, setState] = useState(initialValue)</code></p>
        <p><strong>When to use:</strong> When you need to store and update data that affects rendering</p>
      </Section>

      <Section title="✅ Pros" color="#d4edda">
        <ul>
          <li>Simple and intuitive API</li>
          <li>Triggers re-renders automatically</li>
          <li>State is preserved between renders</li>
          <li>Multiple states can be split into separate hooks</li>
          <li>Lazy initialization for expensive initial values</li>
        </ul>
      </Section>

      <Section title="❌ Cons" color="#f8d7da">
        <ul>
          <li>Updates are asynchronous (batched)</li>
          <li>Can't be called conditionally</li>
          <li>State updates don't merge (unlike class components)</li>
          <li>Closure issues if not careful</li>
          <li>May cause unnecessary re-renders if used poorly</li>
        </ul>
      </Section>

      <Section title="🚫 Common Mistakes" color="#fff3cd">
        <Mistake
          title="1. Mutating State Directly"
          bad={`const [user, setUser] = useState({ name: 'Alice' });
user.name = 'Bob';  // ❌ DOESN'T WORK!
setUser(user);      // Same reference, no re-render!`}
          good={`const [user, setUser] = useState({ name: 'Alice' });
setUser({ ...user, name: 'Bob' });  // ✅ New object`}
          explanation="State must be immutable. Always create new objects/arrays."
        />

        <Mistake
          title="2. Using Previous State Without Functional Update"
          bad={`const increment = () => {
  setCount(count + 1);
  setCount(count + 1);  // ❌ Both use same count value!
  // Result: only +1
}`}
          good={`const increment = () => {
  setCount(c => c + 1);  // ✅ Uses latest value
  setCount(c => c + 1);  // ✅ Uses latest value
  // Result: +2
}`}
          explanation="When new state depends on previous state, always use functional updates."
        />

        <Mistake
          title="3. Complex State in Single useState"
          bad={`const [form, setForm] = useState({
  name: '', email: '', address: '', phone: '', ...
});
// Hard to update individual fields
// All fields re-render together`}
          good={`const [name, setName] = useState('');
const [email, setEmail] = useState('');
// OR use useReducer for complex state
const [form, dispatch] = useReducer(formReducer, initialState);`}
          explanation="Split related but independent state into multiple useState calls."
        />

        <Mistake
          title="4. Expensive Initial State Without Lazy Initialization"
          bad={`// calculateExpensiveValue() runs on EVERY render!
const [data, setData] = useState(calculateExpensiveValue());`}
          good={`// Function only runs ONCE on mount
const [data, setData] = useState(() => calculateExpensiveValue());`}
          explanation="Use function form for expensive initial state calculations."
        />
      </Section>

      <Section title="💭 Common Misconceptions" color="#f3e5f5">
        <Misconception
          myth="State updates happen immediately"
          reality="State updates are asynchronous and batched. Reading state immediately after setState won't show the new value."
          example={`setCount(5);
console.log(count); // ❌ Still old value!
// Use useEffect to react to state changes`}
        />

        <Misconception
          myth="Setting same value triggers re-render"
          reality="React uses Object.is() comparison. Setting the same value doesn't trigger a re-render."
          example={`setCount(5);
setCount(5); // No re-render!
// For objects: same reference = no re-render`}
        />

        <Misconception
          myth="State updates merge automatically"
          reality="Unlike class components, useState doesn't merge. You must spread manually."
          example={`// ❌ This replaces entire object!
setUser({ name: 'Bob' });
// ✅ Merge manually
setUser({ ...user, name: 'Bob' });`}
        />
      </Section>

      <Section title="🎯 Best Practices" color="#e8f5e9">
        <ol>
          <li><strong>Split state logically:</strong> Separate independent state variables</li>
          <li><strong>Use functional updates:</strong> When new state depends on previous state</li>
          <li><strong>Lazy initialization:</strong> For expensive calculations</li>
          <li><strong>Immutability:</strong> Always create new objects/arrays</li>
          <li><strong>State location:</strong> Keep state as low in the tree as possible</li>
          <li><strong>Primitive values:</strong> Prefer primitives over objects when possible</li>
        </ol>
      </Section>
    </div>
  );
}

// ============================================================================
// useEffect GUIDE
// ============================================================================
function UseEffectGuide() {
  return (
    <div>
      <h2>🔄 useEffect Hook - Complete Guide</h2>

      <Section title="Overview" color="#e3f2fd">
        <p><strong>Purpose:</strong> Perform side effects in function components</p>
        <p><strong>Signature:</strong> <code>useEffect(effectFunction, dependencies)</code></p>
        <p><strong>When to use:</strong> Data fetching, subscriptions, DOM manipulation, timers</p>
      </Section>

      <Section title="✅ Pros" color="#d4edda">
        <ul>
          <li>Replaces componentDidMount, componentDidUpdate, componentWillUnmount</li>
          <li>Co-locates related logic together</li>
          <li>Automatic cleanup with return function</li>
          <li>Can have multiple effects for separation of concerns</li>
          <li>Runs after render (doesn't block painting)</li>
        </ul>
      </Section>

      <Section title="❌ Cons" color="#f8d7da">
        <ul>
          <li>Dependency array can be tricky to get right</li>
          <li>Easy to create infinite loops</li>
          <li>Closure issues with stale values</li>
          <li>Runs after every render if dependencies not specified</li>
          <li>Cleanup function must be pure</li>
        </ul>
      </Section>

      <Section title="🚫 Common Mistakes" color="#fff3cd">
        <Mistake
          title="1. Missing Dependencies"
          bad={`useEffect(() => {
  console.log(count);  // ❌ count not in dependencies!
}, []);  // Will always log initial value`}
          good={`useEffect(() => {
  console.log(count);  // ✅ count in dependencies
}, [count]);  // Re-runs when count changes`}
          explanation="Always include all values from component scope that are used in the effect."
        />

        <Mistake
          title="2. Infinite Loop with Object Dependencies"
          bad={`const config = { url: 'api' };
useEffect(() => {
  fetch(config.url);  // ❌ Infinite loop!
}, [config]);  // config is new object every render`}
          good={`const config = { url: 'api' };
useEffect(() => {
  fetch(config.url);
}, [config.url]);  // ✅ Use primitive value
// OR: useMemo for config object`}
          explanation="Objects/arrays are different every render. Use primitives or useMemo."
        />

        <Mistake
          title="3. Forgetting Cleanup"
          bad={`useEffect(() => {
  const timer = setInterval(() => {
    console.log('tick');
  }, 1000);
  // ❌ No cleanup! Memory leak!
}, []);`}
          good={`useEffect(() => {
  const timer = setInterval(() => {
    console.log('tick');
  }, 1000);
  return () => {
    clearInterval(timer);  // ✅ Cleanup
  };
}, []);`}
          explanation="Always cleanup subscriptions, timers, listeners to prevent memory leaks."
        />

        <Mistake
          title="4. Setting State in useEffect Without Dependencies"
          bad={`useEffect(() => {
  setCount(count + 1);  // ❌ Infinite loop!
});  // No dependencies = runs every render`}
          good={`useEffect(() => {
  setCount(c => c + 1);  // ✅ Functional update
}, []);  // Empty array = runs once
// OR: add proper dependencies`}
          explanation="State updates cause re-renders. Without dependencies, creates infinite loop."
        />

        <Mistake
          title="5. Async Function Directly in useEffect"
          bad={`useEffect(async () => {
  // ❌ useEffect can't be async!
  const data = await fetch(url);
}, []);`}
          good={`useEffect(() => {
  const fetchData = async () => {
    const data = await fetch(url);
    setData(data);
  };
  fetchData();  // ✅ Call async function inside
}, []);`}
          explanation="useEffect callback can't be async. Define async function inside and call it."
        />

        <Mistake
          title="6. Stale Closure"
          bad={`useEffect(() => {
  const timer = setInterval(() => {
    setCount(count + 1);  // ❌ Always uses initial count!
  }, 1000);
  return () => clearInterval(timer);
}, []);  // Empty deps = captures initial count`}
          good={`useEffect(() => {
  const timer = setInterval(() => {
    setCount(c => c + 1);  // ✅ Functional update
  }, 1000);
  return () => clearInterval(timer);
}, []);  // Functional update gets latest value`}
          explanation="Empty dependency array captures initial values. Use functional updates."
        />
      </Section>

      <Section title="💭 Common Misconceptions" color="#f3e5f5">
        <Misconception
          myth="useEffect runs before render"
          reality="useEffect runs AFTER render and browser paint. Use useLayoutEffect for synchronous effects."
          example={`// useEffect: render → paint → effect
// useLayoutEffect: render → effect → paint`}
        />

        <Misconception
          myth="Empty dependency array means it never runs again"
          reality="Cleanup function still runs on unmount, and effect runs again if component remounts."
          example={`useEffect(() => {
  return () => console.log('Cleanup runs on unmount');
}, []);  // Cleanup still happens!`}
        />

        <Misconception
          myth="You should add everything to dependencies"
          reality="Only add values that are USED inside the effect. Don't add setState functions (they're stable)."
          example={`const [count, setCount] = useState(0);
useEffect(() => {
  setCount(c => c + 1);
}, []);  // ✅ Don't need setCount in deps`}
        />
      </Section>

      <Section title="🎯 Best Practices" color="#e8f5e9">
        <ol>
          <li><strong>Always specify dependencies:</strong> Use ESLint plugin to catch missing deps</li>
          <li><strong>One effect per concern:</strong> Split unrelated logic into separate useEffects</li>
          <li><strong>Cleanup subscriptions:</strong> Return cleanup function for listeners, timers, etc.</li>
          <li><strong>Functional updates:</strong> Use when updating state based on previous value</li>
          <li><strong>useCallback for dependencies:</strong> Wrap functions used in effects</li>
          <li><strong>Abort fetches:</strong> Use AbortController for fetch requests</li>
          <li><strong>Conditional effects:</strong> Put conditions INSIDE effect, not on dependencies</li>
        </ol>
      </Section>

      <Section title="📚 Dependency Array Patterns" color="#fff3e0">
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f5f5f5' }}>
              <th style={{ padding: 10, border: '1px solid #ddd' }}>Pattern</th>
              <th style={{ padding: 10, border: '1px solid #ddd' }}>When It Runs</th>
              <th style={{ padding: 10, border: '1px solid #ddd' }}>Use Case</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: 10, border: '1px solid #ddd' }}><code>useEffect(fn)</code></td>
              <td style={{ padding: 10, border: '1px solid #ddd' }}>Every render</td>
              <td style={{ padding: 10, border: '1px solid #ddd' }}>Rarely needed. Usually a mistake.</td>
            </tr>
            <tr>
              <td style={{ padding: 10, border: '1px solid #ddd' }}><code>useEffect(fn, [])</code></td>
              <td style={{ padding: 10, border: '1px solid #ddd' }}>Once on mount</td>
              <td style={{ padding: 10, border: '1px solid #ddd' }}>Initial fetch, setup subscriptions</td>
            </tr>
            <tr>
              <td style={{ padding: 10, border: '1px solid #ddd' }}><code>useEffect(fn, [a, b])</code></td>
              <td style={{ padding: 10, border: '1px solid #ddd' }}>When a or b change</td>
              <td style={{ padding: 10, border: '1px solid #ddd' }}>Sync with specific values</td>
            </tr>
          </tbody>
        </table>
      </Section>
    </div>
  );
}

// Additional hook guides would follow the same pattern...
// For brevity, showing structure for remaining hooks

function UseRefGuide() {
  return (
    <div>
      <h2>🎯 useRef Hook - Complete Guide</h2>
      <Section title="Overview" color="#e3f2fd">
        <p><strong>Purpose:</strong> Store mutable values that don't trigger re-renders OR access DOM elements</p>
        <p><strong>Signature:</strong> <code>const ref = useRef(initialValue)</code></p>
        <p><strong>Key Points:</strong> ref.current is mutable and persists between renders</p>
      </Section>

      <Section title="✅ Pros" color="#d4edda">
        <ul>
          <li>Doesn't cause re-renders when value changes</li>
          <li>Persists between renders (unlike regular variables)</li>
          <li>Direct DOM access when needed</li>
          <li>Perfect for storing previous values</li>
          <li>Store timers, subscriptions, etc.</li>
        </ul>
      </Section>

      <Section title="🚫 Common Mistakes" color="#fff3cd">
        <Mistake
          title="1. Expecting Re-Render on ref Change"
          bad={`const countRef = useRef(0);
countRef.current++;  // ❌ UI won't update!`}
          good={`const [count, setCount] = useState(0);
setCount(count + 1);  // ✅ Use useState for UI state`}
          explanation="useRef is for non-visual state. Use useState if you need re-renders."
        />

        <Mistake
          title="2. Reading ref.current During Render"
          bad={`const ref = useRef(0);
return <div>{ref.current}</div>;  // ❌ May show stale value`}
          good={`// Only read/write in effects or event handlers
useEffect(() => {
  console.log(ref.current);  // ✅
});`}
          explanation="ref.current changes don't trigger re-renders. Don't rely on it in JSX."
        />
      </Section>

      <Section title="💭 Misconceptions" color="#f3e5f5">
        <Misconception
          myth="useRef is only for DOM access"
          reality="useRef stores ANY mutable value. DOM refs are just one use case."
          example="Store previous values, timers, any data that shouldn't trigger re-renders."
        />
      </Section>

      <Section title="🎯 Use Cases" color="#e8f5e9">
        <ul>
          <li>Accessing DOM elements (focus, scroll, measurements)</li>
          <li>Storing previous values</li>
          <li>Storing timer IDs</li>
          <li>Storing any mutable value that shouldn't cause re-renders</li>
          <li>Implementing instance variables (like class instance variables)</li>
        </ul>
      </Section>
    </div>
  );
}

// Similar comprehensive guides for useMemo, useCallback, useReducer...

function UseMemoGuide() {
  return (
    <div>
      <h2>⚡ useMemo Hook - Complete Guide</h2>
      <Section title="Overview" color="#e3f2fd">
        <p><strong>Purpose:</strong> Memoize expensive calculations</p>
        <p><strong>Signature:</strong> <code>const value = useMemo(() =&gt; compute(a, b), [a, b])</code></p>
        <p><strong>When to use:</strong> Expensive calculations, referential equality</p>
      </Section>

      <Section title="🚫 Common Mistakes" color="#fff3cd">
        <Mistake
          title="1. Premature Optimization"
          bad={`// ❌ Unnecessary - simple calculation
const doubled = useMemo(() => count * 2, [count]);`}
          good={`// ✅ Just calculate directly
const doubled = count * 2;
// Only use useMemo for EXPENSIVE operations`}
          explanation="Don't use useMemo for simple calculations. It adds overhead."
        />

        <Mistake
          title="2. Relying on useMemo for Correctness"
          bad={`// ❌ Relying on memoization for app logic
const data = useMemo(() => fetchData(), []);
// React may discard memo'd values!`}
          good={`// ✅ Use useMemo only for performance
// Use useState/useEffect for app logic`}
          explanation="React may discard memoized values. Use useMemo for performance only, not correctness."
        />
      </Section>

      <Section title="💭 Misconceptions" color="#f3e5f5">
        <Misconception
          myth="useMemo guarantees value won't recompute"
          reality="React may discard memoized values to free memory. It's an optimization hint, not a guarantee."
          example="Think of useMemo as performance optimization, not semantic guarantee."
        />
      </Section>
    </div>
  );
}

function UseCallbackGuide() {
  return (
    <div>
      <h2>🔗 useCallback Hook - Complete Guide</h2>
      <Section title="Overview" color="#e3f2fd">
        <p><strong>Purpose:</strong> Memoize callback functions</p>
        <p><strong>Signature:</strong> <code>const fn = useCallback(() =&gt; doSomething(a, b), [a, b])</code></p>
        <p><strong>Note:</strong> useCallback(fn, deps) is equivalent to useMemo(() =&gt; fn, deps)</p>
      </Section>

      <Section title="🚫 Common Mistakes" color="#fff3cd">
        <Mistake
          title="1. Wrapping Every Function"
          bad={`// ❌ Unnecessary - no child optimization
const handleClick = useCallback(() => {
  console.log('clicked');
}, []);
// If no memoized child, this adds overhead`}
          good={`// ✅ Only when passing to memoized children
const MemoizedChild = React.memo(Child);
const handleClick = useCallback(() => {
  console.log('clicked');
}, []);
<MemoizedChild onClick={handleClick} />`}
          explanation="useCallback is useful when passing callbacks to memoized components."
        />
      </Section>
    </div>
  );
}

function UseReducerGuide() {
  return (
    <div>
      <h2>🔄 useReducer Hook - Complete Guide</h2>
      <Section title="Overview" color="#e3f2fd">
        <p><strong>Purpose:</strong> Manage complex state logic</p>
        <p><strong>When to use:</strong> Multiple related state values, complex update logic</p>
        <p><strong>Similar to:</strong> Redux reducer pattern</p>
      </Section>

      <Section title="✅ When to Use useReducer Over useState" color="#d4edda">
        <ul>
          <li>Multiple state values that change together</li>
          <li>Complex state update logic</li>
          <li>Next state depends on previous state</li>
          <li>Want to separate state logic from component</li>
          <li>Testing state logic separately</li>
        </ul>
      </Section>
    </div>
  );
}

function UseContextGuide() {
  return (
    <div>
      <h2>🌐 useContext Hook - Complete Guide</h2>
      <Section title="Overview" color="#e3f2fd">
        <p><strong>Purpose:</strong> Access context values without Consumer component</p>
        <p><strong>Signature:</strong> <code>const value = useContext(MyContext)</code></p>
      </Section>

      <Section title="🚫 Common Mistakes" color="#fff3cd">
        <Mistake
          title="1. Context Value is Object (Re-Renders All Consumers)"
          bad={`const [user, setUser] = useState({...});
<UserContext.Provider value={{ user, setUser }}>
  {/* ❌ New object every render! */}
</UserContext.Provider>`}
          good={`const value = useMemo(() => ({ user, setUser }), [user]);
<UserContext.Provider value={value}>
  {/* ✅ Only new object when user changes */}
</UserContext.Provider>`}
          explanation="Memoize context value to prevent unnecessary consumer re-renders."
        />
      </Section>
    </div>
  );
}

function CustomHooksGuide() {
  return (
    <div>
      <h2>🎨 Custom Hooks - Complete Guide</h2>
      <Section title="Overview" color="#e3f2fd">
        <p><strong>Purpose:</strong> Extract and reuse component logic</p>
        <p><strong>Rule:</strong> Must start with "use" and can call other hooks</p>
      </Section>

      <Section title="🎯 Best Practices" color="#e8f5e9">
        <ol>
          <li>Name starts with "use"</li>
          <li>Encapsulate related logic</li>
          <li>Return values and updaters</li>
          <li>Document behavior clearly</li>
          <li>Keep them focused and reusable</li>
        </ol>
      </Section>
    </div>
  );
}

// HELPER COMPONENTS
function Section({ title, color, children }) {
  return (
    <section style={{ 
      padding: '20px', 
      background: color, 
      borderRadius: '8px', 
      marginBottom: '20px' 
    }}>
      <h3 style={{ marginTop: 0 }}>{title}</h3>
      {children}
    </section>
  );
}

function Mistake({ title, bad, good, explanation }) {
  return (
    <div style={{ marginBottom: '20px', padding: '15px', background: '#fff', borderRadius: '5px' }}>
      <h4 style={{ marginTop: 0, color: '#d32f2f' }}>{title}</h4>
      <div style={{ marginBottom: '10px' }}>
        <strong style={{ color: '#d32f2f' }}>❌ Wrong:</strong>
        <pre style={{ 
          background: '#ffe6e6', 
          padding: '10px', 
          borderRadius: '5px',
          overflow: 'auto',
          fontSize: '13px'
        }}>
          <code>{bad}</code>
        </pre>
      </div>
      <div style={{ marginBottom: '10px' }}>
        <strong style={{ color: '#2e7d32' }}>✅ Correct:</strong>
        <pre style={{ 
          background: '#e6ffe6', 
          padding: '10px', 
          borderRadius: '5px',
          overflow: 'auto',
          fontSize: '13px'
        }}>
          <code>{good}</code>
        </pre>
      </div>
      <p style={{ 
        marginBottom: 0, 
        padding: '10px', 
        background: '#f5f5f5', 
        borderRadius: '5px',
        fontSize: '14px'
      }}>
        <strong>Explanation:</strong> {explanation}
      </p>
    </div>
  );
}

function Misconception({ myth, reality, example }) {
  return (
    <div style={{ marginBottom: '20px', padding: '15px', background: '#fff', borderRadius: '5px' }}>
      <p style={{ margin: '0 0 10px 0' }}>
        <strong style={{ color: '#d32f2f' }}>❌ Myth:</strong> {myth}
      </p>
      <p style={{ margin: '0 0 10px 0' }}>
        <strong style={{ color: '#2e7d32' }}>✅ Reality:</strong> {reality}
      </p>
      {example && (
        <pre style={{ 
          background: '#f5f5f5', 
          padding: '10px', 
          borderRadius: '5px',
          overflow: 'auto',
          fontSize: '13px',
          margin: 0
        }}>
          <code>{example}</code>
        </pre>
      )}
    </div>
  );
}
