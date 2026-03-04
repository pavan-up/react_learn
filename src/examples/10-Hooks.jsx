/**
 * USING HOOKS
 * ===========
 * Hooks are functions that let you "hook into" React features
 * 
 * COMMON HOOKS:
 * 1. useState - Add state to your component
 * 2. useEffect - Perform side effects
 * 3. useRef - Reference a value that doesn't trigger re-renders
 * 4. useMemo - Memoize expensive calculations
 * 5. useCallback - Memoize callback functions
 * 6. useContext - Access context values
 * 7. useReducer - Complex state logic
 * 
 * HOOK RULES:
 * 1. Only call at the top level (not in loops/conditions/nested functions)
 * 2. Only call from React functions (components or custom hooks)
 * 3. Custom hooks must start with "use"
 * 
 * EDGE CASES & GOTCHAS:
 * 1. useEffect cleanup function
 * 2. useEffect dependency array (empty, missing, or full)
 * 3. useRef doesn't trigger re-renders
 * 4. useMemo/useCallback are optimizations, not guarantees
 * 5. Infinite loop if state update depends on itself
 */

import { useState, useEffect, useRef, useMemo, useCallback, useReducer } from 'react';

export default function Hooks() {
  return (
    <div className="example-container">
      <h1>10 - Using Hooks</h1>

      <UseStateExample />
      <UseEffectExample />
      <UseRefExample />
      <UseMemoExample />
      <UseCallbackExample />
      <UseReducerExample />
      <CustomHookExample />
      <EdgeCases />
    </div>
  );
}

// useState Hook
function UseStateExample() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  return (
    <section style={{ padding: '15px', background: '#e3f2fd', borderRadius: '8px', marginTop: '20px' }}>
      <h2>1. useState Hook</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <div style={{ marginTop: '10px' }}>
        <input 
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type something..."
        />
        <p>You typed: {text}</p>
      </div>
    </section>
  );
}

// useEffect Hook
function UseEffectExample() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState(null);

  // Runs on every render
  useEffect(() => {
    console.log('Effect: Component rendered');
  });

  // Runs only once (on mount)
  useEffect(() => {
    console.log('Effect: Component mounted');
    return () => {
      console.log('Cleanup: Component unmounted');
    };
  }, []);

  // Runs when count changes
  useEffect(() => {
    console.log('Effect: Count changed to', count);
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <section style={{ padding: '15px', background: '#f3e5f5', borderRadius: '8px', marginTop: '20px' }}>
      <h2>2. useEffect Hook</h2>
      <p>Count: {count} (Check browser title and console!)</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <div style={{ marginTop: '10px', background: '#fff', padding: '10px', borderRadius: '5px' }}>
        <strong>Three useEffect variants:</strong>
        <ol style={{ fontSize: '14px', marginTop: '5px' }}>
          <li>No dependency array → runs on every render</li>
          <li>Empty array [] → runs once on mount</li>
          <li>With dependencies [count] → runs when count changes</li>
        </ol>
      </div>
    </section>
  );
}

// useRef Hook
function UseRefExample() {
  const [count, setCount] = useState(0);
  const renderCount = useRef(0);
  const inputRef = useRef(null);
  const prevCountRef = useRef(0);

  useEffect(() => {
    renderCount.current++;
    prevCountRef.current = count;
  });

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <section style={{ padding: '15px', background: '#e8f5e9', borderRadius: '8px', marginTop: '20px' }}>
      <h2>3. useRef Hook</h2>
      <p>Count: {count}</p>
      <p>Render count: {renderCount.current} (doesn't trigger re-render!)</p>
      <p>Previous count: {prevCountRef.current}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      
      <div style={{ marginTop: '15px' }}>
        <input ref={inputRef} placeholder="I can be focused programmatically" />
        <button onClick={focusInput} style={{ marginLeft: '10px' }}>
          Focus Input
        </button>
      </div>

      <div style={{ marginTop: '10px', background: '#fff', padding: '10px', borderRadius: '5px' }}>
        <strong>useRef uses:</strong>
        <ul style={{ fontSize: '14px' }}>
          <li>Store values without triggering re-renders</li>
          <li>Access DOM elements directly</li>
          <li>Keep track of previous values</li>
        </ul>
      </div>
    </section>
  );
}

// useMemo Hook
function UseMemoExample() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  // Expensive calculation (simulated)
  const expensiveCalculation = useMemo(() => {
    console.log('Running expensive calculation...');
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += count;
    }
    return result;
  }, [count]); // Only recalculates when count changes

  return (
    <section style={{ padding: '15px', background: '#fff3e0', borderRadius: '8px', marginTop: '20px' }}>
      <h2>4. useMemo Hook</h2>
      <p>Count: {count}</p>
      <p>Expensive result: {expensiveCalculation}</p>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      
      <div style={{ marginTop: '15px' }}>
        <p>Other: {other}</p>
        <button onClick={() => setOther(other + 1)}>
          Increment Other (check console)
        </button>
      </div>

      <div style={{ marginTop: '10px', background: '#fff', padding: '10px', borderRadius: '5px' }}>
        <p style={{ fontSize: '14px' }}>
          Expensive calculation only runs when 'count' changes, not 'other'.
          Check console to see when it runs!
        </p>
      </div>
    </section>
  );
}

// useCallback Hook
function UseCallbackExample() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  // Without useCallback - new function every render
  const handleClick = () => {
    console.log('Clicked!', count);
  };

  // With useCallback - same function reference (unless count changes)
  const memoizedHandleClick = useCallback(() => {
    console.log('Memoized clicked!', count);
  }, [count]);

  return (
    <section style={{ padding: '15px', background: '#fce4ec', borderRadius: '8px', marginTop: '20px' }}>
      <h2>5. useCallback Hook</h2>
      <p>Count: {count}</p>
      <button onClick={memoizedHandleClick}>Click Me</button>
      <button onClick={() => setCount(count + 1)} style={{ marginLeft: '10px' }}>
        Increment
      </button>

      <div style={{ marginTop: '10px', background: '#fff', padding: '10px', borderRadius: '5px' }}>
        <p style={{ fontSize: '14px' }}>
          useCallback memoizes functions to prevent unnecessary re-renders of child components.
          Similar to useMemo but for functions.
        </p>
      </div>
    </section>
  );
}

// useReducer Hook
function counterReducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return { count: 0 };
    case 'set':
      return { count: action.payload };
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

function UseReducerExample() {
  const [state, dispatch] = useReducer(counterReducer, { count: 0 });

  return (
    <section style={{ padding: '15px', background: '#e1f5fe', borderRadius: '8px', marginTop: '20px' }}>
      <h2>6. useReducer Hook</h2>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })} style={{ marginLeft: '5px' }}>-</button>
      <button onClick={() => dispatch({ type: 'reset' })} style={{ marginLeft: '5px' }}>Reset</button>
      <button onClick={() => dispatch({ type: 'set', payload: 100 })} style={{ marginLeft: '5px' }}>
        Set to 100
      </button>

      <div style={{ marginTop: '10px', background: '#fff', padding: '10px', borderRadius: '5px' }}>
        <p style={{ fontSize: '14px' }}>
          useReducer is preferred for complex state logic. Similar to Redux!
        </p>
      </div>
    </section>
  );
}

// Custom Hook
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => c - 1);
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset };
}

function CustomHookExample() {
  const counter1 = useCounter(0);
  const counter2 = useCounter(10);

  return (
    <section style={{ padding: '15px', background: '#f1f8e9', borderRadius: '8px', marginTop: '20px' }}>
      <h2>7. Custom Hooks</h2>
      
      <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
        <p>Counter 1: {counter1.count}</p>
        <button onClick={counter1.increment}>+</button>
        <button onClick={counter1.decrement} style={{ marginLeft: '5px' }}>-</button>
        <button onClick={counter1.reset} style={{ marginLeft: '5px' }}>Reset</button>
      </div>

      <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
        <p>Counter 2: {counter2.count}</p>
        <button onClick={counter2.increment}>+</button>
        <button onClick={counter2.decrement} style={{ marginLeft: '5px' }}>-</button>
        <button onClick={counter2.reset} style={{ marginLeft: '5px' }}>Reset</button>
      </div>

      <div style={{ background: '#fff', padding: '10px', borderRadius: '5px' }}>
        <p style={{ fontSize: '14px' }}>
          Custom hooks let you extract component logic into reusable functions.
          They must start with "use" and can call other hooks!
        </p>
      </div>
    </section>
  );
}

// Edge Cases
function EdgeCases() {
  return (
    <section className="edge-case" style={{ marginTop: '20px' }}>
      <h3>⚠️ Hook Edge Cases & Gotchas</h3>

      <div style={{ background: '#f8d7da', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
        <h4>1. useEffect Cleanup</h4>
        <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`useEffect(() => {
  const timer = setInterval(() => {
    console.log('Tick');
  }, 1000);
  
  // ✅ Cleanup function prevents memory leaks
  return () => {
    clearInterval(timer);
  };
}, []);`}
        </code>
      </div>

      <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
        <h4>2. Infinite Loop Danger</h4>
        <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ INFINITE LOOP - Missing dependency array
useEffect(() => {
  setCount(count + 1); // Triggers re-render → effect runs → infinite!
});

// ❌ INFINITE LOOP - Object in dependency
useEffect(() => {
  setData({ ...data, new: 'value' });
}, [data]); // data changes → effect runs → data changes → infinite!

// ✅ CORRECT - Proper dependencies or functional update
useEffect(() => {
  setCount(c => c + 1);
}, []); // Only runs once`}
        </code>
      </div>

      <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
        <h4>3. useRef Doesn't Trigger Re-renders</h4>
        <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`const ref = useRef(0);

ref.current = 100; // ❌ Doesn't cause re-render!
console.log(ref.current); // 100 (but UI won't update)

// If you need re-renders, use useState instead`}
        </code>
      </div>

      <div style={{ background: '#d4edda', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
        <h4>4. Stale Closures in useEffect</h4>
        <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`const [count, setCount] = useState(0);

useEffect(() => {
  const timer = setInterval(() => {
    console.log(count); // ❌ Always logs 0! (stale closure)
  }, 1000);
  return () => clearInterval(timer);
}, []); // Empty deps = captures initial count

// ✅ CORRECT - Include in dependencies or use functional update
useEffect(() => {
  const timer = setInterval(() => {
    setCount(c => c + 1); // Uses latest value
  }, 1000);
  return () => clearInterval(timer);
}, []);`}
        </code>
      </div>

      <div style={{ background: '#ffe6f0', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
        <h4>5. useMemo/useCallback Are Optimizations</h4>
        <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// React may "forget" memoized values to free memory
// Don't rely on them for correctness, only performance

// ❌ WRONG - Relying on useMemo for correctness
const data = useMemo(() => fetchData(), []); // Might re-run!

// ✅ CORRECT - Use for performance optimization only`}
        </code>
      </div>

      <div style={{ background: '#f0e6ff', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
        <h4>6. Hook Call Order Must Be Consistent</h4>
        <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Conditional hook
if (condition) {
  const [state, setState] = useState(0); // ERROR!
}

// ❌ WRONG - Hook in loop
for (let i = 0; i < 5; i++) {
  const [state, setState] = useState(0); // ERROR!
}

// ✅ CORRECT - Hooks at top level
const [state, setState] = useState(0);
if (condition) {
  // Use state here
}`}
        </code>
      </div>
    </section>
  );
}
