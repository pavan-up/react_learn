/**
 * COMMON REACT MISTAKES & ANTI-PATTERNS
 * ======================================
 * Comprehensive reference of mistakes developers make when learning React
 */

import { useState } from 'react';

export default function CommonMistakes() {
  const [category, setCategory] = useState('all');

  const categories = {
    all: 'All Mistakes',
    hooks: 'Hooks',
    state: 'State Management',
    rendering: 'Rendering & Performance',
    effects: 'Side Effects',
    props: 'Props & Components',
  };

  return (
    <div className="example-container">
      <h1>⚠️ Common React Mistakes & Anti-Patterns</h1>

      <nav style={{ 
        display: 'flex', 
        gap: '10px', 
        flexWrap: 'wrap',
        marginBottom: '30px',
        padding: '20px',
        background: '#f5f5f5',
        borderRadius: '8px'
      }}>
        {Object.entries(categories).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setCategory(key)}
            style={{
              padding: '10px 20px',
              background: category === key ? '#f44336' : '#fff',
              color: category === key ? '#fff' : '#333',
              border: category === key ? 'none' : '2px solid #ddd',
              borderRadius: '5px',
              fontWeight: category === key ? 'bold' : 'normal'
            }}
          >
            {label}
          </button>
        ))}
      </nav>

      {(category === 'all' || category === 'hooks') && <HooksMistakes />}
      {(category === 'all' || category === 'state') && <StateMistakes />}
      {(category === 'all' || category === 'rendering') && <RenderingMistakes />}
      {(category === 'all' || category === 'effects') && <EffectsMistakes />}
      {(category === 'all' || category === 'props') && <PropsMistakes />}
    </div>
  );
}

function HooksMistakes() {
  return (
    <Section title="🎣 Hooks Mistakes" severity="high">
      <Mistake
        title="1. Calling Hooks Conditionally"
        severity="critical"
        code={`// ❌ CRITICAL ERROR - Will break your app!
if (condition) {
  const [state, setState] = useState(0);
}

for (let i = 0; i < 5; i++) {
  const [state, setState] = useState(0);
}

// ✅ CORRECT
const [state, setState] = useState(0);
if (condition) {
  // Use state here
}`}
        why="React relies on hook call order to track state. Conditional hooks break this."
        fix="Always call hooks at the top level. Put conditions INSIDE hooks, not around them."
      />

      <Mistake
        title="2. Forgetting useEffect Dependencies"
        severity="high"
        code={`// ❌ WRONG - Missing dependency
useEffect(() => {
  console.log(count);  // Uses count but not in deps
}, []);  // Always logs 0!

// ✅ CORRECT
useEffect(() => {
  console.log(count);
}, [count]);  // Re-runs when count changes`}
        why="Effect captures values from when it was created (closure)."
        fix="Use ESLint plugin react-hooks/exhaustive-deps to catch these."
      />

      <Mistake
        title="3. Infinite Loop with useEffect"
        severity="critical"
        code={`// ❌ INFINITE LOOP!
const [count, setCount] = useState(0);
useEffect(() => {
  setCount(count + 1);  // Triggers re-render
});  // No deps = runs every render = infinite!

// ❌ ALSO INFINITE!
const config = { url: 'api' };
useEffect(() => {
  fetch(config.url);
}, [config]);  // config is new every render!

// ✅ CORRECT
useEffect(() => {
  setCount(c => c + 1);
}, []);  // Empty deps = run once

// ✅ ALSO CORRECT
useEffect(() => {
  fetch(config.url);
}, [config.url]);  // Use primitive value`}
        why="State updates cause re-renders. Object dependencies recreated every render."
        fix="Always include dependency array. Use primitives or useMemo for objects."
      />

      <Mistake
        title="4. Not Cleaning Up useEffect"
        severity="high"
        code={`// ❌ MEMORY LEAK!
useEffect(() => {
  const timer = setInterval(() => tick(), 1000);
  // No cleanup!
}, []);

useEffect(() => {
  window.addEventListener('scroll', handleScroll);
  // No cleanup!
}, []);

// ✅ CORRECT
useEffect(() => {
  const timer = setInterval(() => tick(), 1000);
  return () => clearInterval(timer);
}, []);

useEffect(() => {
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);`}
        why="Subscriptions, timers, listeners persist after unmount causing memory leaks."
        fix="Always return cleanup function that removes subscriptions/listeners/timers."
      />
    </Section>
  );
}

function StateMistakes() {
  return (
    <Section title="🗃️ State Management Mistakes" severity="high">
      <Mistake
        title="5. Mutating State Directly"
        severity="critical"
        code={`// ❌ DOESN'T WORK!
const [user, setUser] = useState({ name: 'Alice' });
user.name = 'Bob';
setUser(user);  // Same reference, no re-render!

const [items, setItems] = useState([1, 2, 3]);
items.push(4);
setItems(items);  // Same reference, no re-render!

// ✅ CORRECT
setUser({ ...user, name: 'Bob' });
setItems([...items, 4]);`}
        why="React uses Object.is() to compare. Same reference = no re-render."
        fix="Always create new objects/arrays with spread operator or other immutable methods."
      />

      <Mistake
        title="6. Reading State Immediately After Setting"
        severity="medium"
        code={`// ❌ DOESN'T WORK AS EXPECTED
setCount(5);
console.log(count);  // Still old value!

// ✅ CORRECT
setCount(5);
// Use useEffect to react to changes
useEffect(() => {
  console.log(count);  // New value
}, [count]);`}
        why="State updates are asynchronous and batched."
        fix="Use useEffect to react to state changes, or use functional updates."
      />

      <Mistake
        title="7. Not Using Functional Updates"
        severity="medium"
        code={`// ❌ WRONG - Multiple updates use same value
setCount(count + 1);
setCount(count + 1);
setCount(count + 1);
// Result: only +1

// ❌ WRONG - Stale closure in async
setTimeout(() => {
  setCount(count + 1);  // Uses old count!
}, 1000);

// ✅ CORRECT
setCount(c => c + 1);
setCount(c => c + 1);
setCount(c => c + 1);
// Result: +3

setTimeout(() => {
  setCount(c => c + 1);  // Uses latest!
}, 1000);`}
        why="State updates are batched. Closures capture old values."
        fix="Use functional updates when new state depends on previous state."
      />
    </Section>
  );
}

function RenderingMistakes() {
  return (
    <Section title="🔄 Rendering & Performance Mistakes" severity="medium">
      <Mistake
        title="8. Defining Components Inside Components"
        severity="high"
        code={`// ❌ TERRIBLE! Component unmounts/remounts every render
function ParentComponent() {
  function ChildComponent() {
    return <div>Child</div>;
  }
  return <ChildComponent />;
}

// ✅ CORRECT - Define outside
function ChildComponent() {
  return <div>Child</div>;
}

function ParentComponent() {
  return <ChildComponent />;
}`}
        why="New component definition every render causes complete unmount/remount."
        fix="Define components at module level, not inside other components."
      />

      <Mistake
        title="9. Creating New Objects/Functions in Render"
        severity="medium"
        code={`// ❌ CAUSES UNNECESSARY RE-RENDERS
function Component() {
  return (
    <ChildComponent 
      style={{ color: 'red' }}  // New object every render
      onClick={() => doSomething()}  // New function every render
    />
  );
}

// ✅ BETTER
const style = { color: 'red' };  // Outside component
function Component() {
  const handleClick = useCallback(() => {
    doSomething();
  }, []);
  
  return <ChildComponent style={style} onClick={handleClick} />;
}`}
        why="New objects/functions have different references, causing child re-renders."
        fix="Move static values outside. Use useMemo/useCallback for dynamic values."
      />

      <Mistake
        title="10. Using Index as Key in Lists"
        severity="medium"
        code={`// ❌ WRONG - Problems with reordering/insertion
{items.map((item, index) => (
  <div key={index}>{item}</div>
))}

// ✅ CORRECT - Use unique, stable IDs
{items.map(item => (
  <div key={item.id}>{item.name}</div>
))}`}
        why="Index changes when list is reordered/filtered, causing incorrect updates."
        fix="Use unique, stable IDs. Generate with uuid if items don't have IDs."
      />
    </Section>
  );
}

function EffectsMistakes() {
  return (
    <Section title="⚡ Side Effects Mistakes" severity="high">
      <Mistake
        title="11. Making useEffect Async"
        severity="high"
        code={`// ❌ WRONG - useEffect can't be async
useEffect(async () => {
  const data = await fetch(url);
}, []);

// ✅ CORRECT - Define async function inside
useEffect(() => {
  const fetchData = async () => {
    const data = await fetch(url);
    setData(data);
  };
  fetchData();
}, []);

// ✅ ALSO CORRECT - With abort controller
useEffect(() => {
  const controller = new AbortController();
  
  fetch(url, { signal: controller.signal })
    .then(res => res.json())
    .then(setData);
    
  return () => controller.abort();
}, []);`}
        why="useEffect callback must return cleanup function or nothing, not a promise."
        fix="Define async function inside useEffect and call it."
      />

      <Mistake
        title="12. Fetching in useEffect Without Cleanup"
        severity="high"
        code={`// ❌ WRONG - Race condition!
useEffect(() => {
  fetch(url).then(data => setData(data));
}, [url]);
// If url changes quickly, old request might finish last!

// ✅ CORRECT - Ignore stale requests
useEffect(() => {
  let ignore = false;
  fetch(url).then(data => {
    if (!ignore) setData(data);
  });
  return () => { ignore = true; };
}, [url]);

// ✅ BETTER - Abort controller
useEffect(() => {
  const controller = new AbortController();
  fetch(url, { signal: controller.signal })
    .then(res => res.json())
    .then(setData)
    .catch(err => {
      if (err.name !== 'AbortError') {
        console.error(err);
      }
    });
  return () => controller.abort();
}, [url]);`}
        why="Multiple requests can complete out of order (race condition)."
        fix="Use ignore flag or AbortController to cancel stale requests."
      />
    </Section>
  );
}

function PropsMistakes() {
  return (
    <Section title="📦 Props & Components Mistakes" severity="medium">
      <Mistake
        title="13. Mutating Props"
        severity="critical"
        code={`// ❌ NEVER MUTATE PROPS!
function Component({ user }) {
  user.name = 'Bob';  // BREAKS REACT!
  return <div>{user.name}</div>;
}

// ✅ CORRECT
function Component({ user }) {
  // Props are read-only
  return <div>{user.name}</div>;
}

// If you need to modify, copy to state first
function Component({ user }) {
  const [localUser, setLocalUser] = useState(user);
  const updateName = () => {
    setLocalUser({ ...localUser, name: 'Bob' });
  };
  return <div>{localUser.name}</div>;
}`}
        why="Props are read-only. Mutating breaks React's unidirectional data flow."
        fix="Never mutate props. Copy to state if you need to modify."
      />

      <Mistake
        title="14. Spreading Props Blindly"
        severity="low"
        code={`// ❌ SECURITY RISK - XSS vulnerability
function Component(props) {
  return <div {...props} />;
}
// User could pass: dangerouslySetInnerHTML={{__html: '<script>...'}}

// ✅ BETTER - Explicit props
function Component({ className, style, children }) {
  return <div className={className} style={style}>{children}</div>;
}

// ✅ OK if you filter
function Component({ onClick, ...rest }) {
  const { dangerouslySetInnerHTML, ...safeProps } = rest;
  return <div {...safeProps} />;
}`}
        why="Spreading all props can accidentally include dangerous props."
        fix="Explicitly list props or filter dangerous ones."
      />

      <Mistake
        title="15. Not Memoizing Context Values"
        severity="medium"
        code={`// ❌ WRONG - New object every render, all consumers re-render!
function App() {
  const [user, setUser] = useState({});
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

// ✅ CORRECT
function App() {
  const [user, setUser] = useState({});
  const value = useMemo(() => ({ user, setUser }), [user]);
  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}`}
        why="New context value object causes all consumers to re-render."
        fix="Memoize context value with useMemo."
      />
    </Section>
  );
}

// Helper Components
function Section({ title, severity, children }) {
  const colors = {
    critical: '#f44336',
    high: '#ff9800',
    medium: '#ffc107',
    low: '#4caf50'
  };

  return (
    <section style={{ 
      marginBottom: '40px',
      padding: '20px',
      background: '#fff',
      borderRadius: '8px',
      borderLeft: `5px solid ${colors[severity]}`
    }}>
      <h2 style={{ marginTop: 0, color: colors[severity] }}>{title}</h2>
      {children}
    </section>
  );
}

function Mistake({ title, severity, code, why, fix }) {
  const severityColors = {
    critical: '#f44336',
    high: '#ff9800',
    medium: '#ffc107',
    low: '#4caf50'
  };

  const severityLabels = {
    critical: '🔴 CRITICAL',
    high: '🟠 HIGH',
    medium: '🟡 MEDIUM',
    low: '🟢 LOW'
  };

  return (
    <div style={{ 
      marginBottom: '30px',
      padding: '20px',
      background: '#f9f9f9',
      borderRadius: '8px',
      border: `2px solid ${severityColors[severity]}`
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h3 style={{ margin: 0 }}>{title}</h3>
        <span style={{ 
          padding: '5px 15px',
          background: severityColors[severity],
          color: '#fff',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: 'bold'
        }}>
          {severityLabels[severity]}
        </span>
      </div>

      <pre style={{ 
        background: '#fff',
        padding: '15px',
        borderRadius: '5px',
        overflow: 'auto',
        fontSize: '13px',
        border: '1px solid #ddd'
      }}>
        <code>{code}</code>
      </pre>

      <div style={{ marginTop: '15px' }}>
        <p style={{ marginBottom: '10px' }}>
          <strong>❓ Why this is a problem:</strong><br />
          {why}
        </p>
        <p style={{ marginBottom: 0 }}>
          <strong>✅ How to fix:</strong><br />
          {fix}
        </p>
      </div>
    </div>
  );
}
