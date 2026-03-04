/**
 * useEffect HOOK
 * ==============
 * Handle side effects in function components
 * 
 * SYNTAX: useEffect(setup, dependencies?)
 * 
 * KEY CONCEPTS:
 * 1. Runs after render (after DOM updates)
 * 2. Replaces componentDidMount, componentDidUpdate, componentWillUnmount
 * 3. Dependencies array controls when effect runs
 * 4. Return cleanup function to clean up side effects
 * 5. Multiple useEffects can exist in one component
 * 
 * WHEN TO USE:
 * ✅ Fetching data from APIs
 * ✅ Setting up subscriptions (websockets, event listeners)
 * ✅ Manipulating DOM directly
 * ✅ Timers (setTimeout, setInterval)
 * ✅ Logging, analytics
 * ✅ Syncing with external systems (localStorage, browser APIs)
 * 
 * WHEN NOT TO USE:
 * ❌ Transforming data for rendering (do in render or useMemo)
 * ❌ Handling user events (use event handlers instead)
 * ❌ Initializing state (use useState or lazy initializer)
 * ❌ If useLayoutEffect is needed (synchronous DOM mutations)
 * 
 * DEPENDENCY ARRAY PATTERNS:
 * 1. No array: useEffect(fn) → Runs after every render
 * 2. Empty array: useEffect(fn, []) → Runs once on mount
 * 3. With deps: useEffect(fn, [a, b]) → Runs when a or b changes
 * 
 * EDGE CASES & GOTCHAS:
 * 1. Infinite loops if missing dependencies or setting state unconditionally
 * 2. Cleanup function runs before next effect AND on unmount
 * 3. Effects run AFTER render, not during (use useLayoutEffect for sync)
 * 4. Stale closures - accessing old values if deps missing
 * 5. React 18 Strict Mode runs effects twice in dev (intentional!)
 * 6. Can't use async function directly (use async inside)
 */

import { useState, useEffect, useRef } from 'react';

export default function UseEffectExample() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [timer, setTimer] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // Example 1: Runs after every render (NO dependency array)
  useEffect(() => {
    console.log('🔵 Effect runs after EVERY render');
    document.title = `Count: ${count}`;
  }); // ⚠️ No dependency array - runs every render

  // Example 2: Runs ONCE on mount (EMPTY dependency array)
  useEffect(() => {
    console.log('🟢 Component mounted! (runs once)');
    
    // Cleanup runs on unmount
    return () => {
      console.log('🔴 Component unmounting!');
    };
  }, []); // Empty array [] = runs once

  // Example 3: Runs when specific values change
  useEffect(() => {
    console.log(`🟡 Count changed to: ${count}`);
    
    if (count >= 10) {
      alert('Count reached 10!');
    }
  }, [count]); // Runs when count changes

  // Example 4: Fetching data (with cleanup)
  useEffect(() => {
    let isCancelled = false;

    async function fetchData() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
        console.log("Requesting Data");
        const json = await response.json();
        console.log("Data Received", json);
        // Check if component is still mounted
        if (!isCancelled) {
          console.log("Setting Data");  
          setData(json);
        }
      } catch (error) {
        if (!isCancelled) {
          console.error('Fetch error:', error);
        }
      }
    }

    fetchData();

    // Cleanup: prevent setting state on unmounted component
    return () => {
      isCancelled = true;
    };
  }, []); // Fetch once on mount

  // Example 5: Event listeners (with cleanup)
  useEffect(() => {
    function handleOnline() {
      setIsOnline(true);
    }
    function handleOffline() {
      setIsOnline(false);
    }

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Cleanup: remove listeners
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []); // Set up once


  // Example: Create incorrect way of event listeners without returning cleanup function, cause error in react strict dev mode
  // useEffect(() => {
  //   function handleResize() {
  //     setWindowWidth(window.innerWidth);
  //   }
  //   console.log("Adding event listener");
  //   window.addEventListener('resize', handleResize);

  //   // return () => window.removeEventListener('resize', handleResize);
  // }, []);


  // Example 5.5: SetTimeout (with cleanup)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      console.log('Timeout triggered!');
    }, 3000);

    return () => clearTimeout(timeoutId);
  }, []); 

  // Example 6: Window resize (with cleanup)
  useEffect(() => {
    function handleResize() {
      setWindowWidth(window.innerWidth);
    }

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Example 7: Timer (with cleanup)
  useEffect(() => {
    let intervalId;

    if (isRunning) {
      intervalId = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }

    // Cleanup: clear interval
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isRunning]); // Re-run when isRunning changes

  // Example 8: localStorage sync
  useEffect(() => {
    localStorage.setItem('count', count.toString());
  }, [count]);

  return (
    <div className="example-container">
      <h1>10 - useEffect Hook</h1>

      <div style={{ position: 'sticky', top: 0, background: '#fff3cd', padding: '10px', borderRadius: '8px', marginBottom: '20px', zIndex: 100 }}>
        <strong>Check Browser Console</strong> to see effect execution order!
      </div>

      <section style={{ padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
        <h2>Basic Effect - Document Title</h2>
        <p>Current count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)} style={{ marginLeft: '10px' }}>Decrement</button>
        <p style={{ fontSize: '12px', color: '#666' }}>
          Check your browser tab title - it updates on every render!
        </p>
      </section>

      <section style={{ padding: '15px', background: '#e3f2fd', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Data Fetching (Mount Only)</h2>
        {data ? (
          <div style={{ background: '#fff', padding: '10px', borderRadius: '5px' }}>
            <h4>{data.title}</h4>
            <p>Completed: {data.completed ? '✅ Yes' : '❌ No'}</p>
          </div>
        ) : (
          <p>Loading data...</p>
        )}
      </section>

      <section style={{ padding: '15px', background: '#f3e5f5', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Event Listeners (Online/Offline)</h2>
        <div style={{ fontSize: '24px', padding: '20px', background: isOnline ? '#d4edda' : '#f8d7da', borderRadius: '8px', textAlign: 'center' }}>
          {isOnline ? '🟢 Online' : '🔴 Offline'}
        </div>
        <p style={{ fontSize: '12px', marginTop: '10px' }}>Try disconnecting your internet!</p>
      </section>

      <section style={{ padding: '15px', background: '#e8f5e9', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Window Resize Listener</h2>
        <p style={{ fontSize: '24px' }}>Window Width: {windowWidth}px</p>
        <p style={{ fontSize: '12px' }}>Resize your browser window to see it update!</p>
      </section>

      <section style={{ padding: '15px', background: '#fff3e0', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Timer with Cleanup</h2>
        <div style={{ fontSize: '36px', textAlign: 'center', padding: '20px', background: '#fff', borderRadius: '8px' }}>
          {timer}s
        </div>
        <div style={{ marginTop: '10px' }}>
          <button onClick={() => setIsRunning(!isRunning)}>
            {isRunning ? 'Pause' : 'Start'}
          </button>
          <button onClick={() => setTimer(0)} style={{ marginLeft: '10px' }}>
            Reset
          </button>
        </div>
      </section>

      <section className="edge-case" style={{ marginTop: '20px' }}>
        <h3>⚠️ Edge Cases, Common Mistakes & Best Practices</h3>

        <div style={{ background: '#f8d7da', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>1. Infinite Loop (Missing Dependencies)</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ INFINITE LOOP - Sets state every render
useEffect(() => {
  setCount(count + 1);  // Triggers render → effect runs → infinite!
});

// ❌ INFINITE LOOP - Dependency causes effect to run
useEffect(() => {
  setData({ value: 1 });  // New object every time
}, [data]);  // data changes → effect runs → infinite!

// ✅ CORRECT - Use dependency array properly
useEffect(() => {
  // Only run on mount
}, []);

// ✅ CORRECT - Only run when specific value changes
useEffect(() => {
  if (shouldUpdate) {
    setCount(count + 1);
  }
}, [shouldUpdate]);`}
          </code>
        </div>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>2. Async Functions in useEffect</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Can't make effect function async
useEffect(async () => {
  const data = await fetch(url);  // ERROR!
}, []);

// ✅ CORRECT - Define async function inside
useEffect(() => {
  async function fetchData() {
    const response = await fetch(url);
    const data = await response.json();
    setData(data);
  }
  fetchData();
}, []);

// ✅ ALSO CORRECT - Use .then()
useEffect(() => {
  fetch(url)
    .then(res => res.json())
    .then(data => setData(data));
}, []);`}
          </code>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>3. Cleanup Functions</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// Cleanup runs:
// 1. Before the effect runs again (on re-render)
// 2. When component unmounts

useEffect(() => {
  const id = setInterval(() => console.log('tick'), 1000);
  
  // ✅ MUST cleanup timers
  return () => clearInterval(id);
}, []);

useEffect(() => {
  window.addEventListener('scroll', handleScroll);
  
  // ✅ MUST cleanup event listeners
  return () => window.removeEventListener('scroll', handleScroll);
}, []);

useEffect(() => {
  const subscription = api.subscribe(data => setData(data));
  
  // ✅ MUST cleanup subscriptions
  return () => subscription.unsubscribe();
}, []);`}
          </code>
        </div>

        <div style={{ background: '#d4edda', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>4. Stale Closures</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ STALE - Closes over old count value
useEffect(() => {
  const id = setInterval(() => {
    setCount(count + 1);  // Always uses initial count!
  }, 1000);
  return () => clearInterval(id);
}, []);  // Missing 'count' dependency

// ✅ FIX 1 - Add to dependencies (effect re-runs)
useEffect(() => {
  const id = setInterval(() => {
    setCount(count + 1);
  }, 1000);
  return () => clearInterval(id);
}, [count]);  // Re-creates interval each time

// ✅ FIX 2 - Use functional update (best!)
useEffect(() => {
  const id = setInterval(() => {
    setCount(c => c + 1);  // Always current!  
  }, 1000);
  return () => clearInterval(id);
}, []);  // Runs once, no stale closure`}
          </code>
        </div>

        <div style={{ background: '#ffe6f0', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>5. Race Conditions in Data Fetching</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ RACE CONDITION - Fast clicks cause wrong data
useEffect(() => {
  fetch(\`/api/user/\${userId}\`)
    .then(res => res.json())
    .then(data => setUser(data));  // May set old user!
}, [userId]);

// ✅ FIX 1 - Cancellation flag
useEffect(() => {
  let cancelled = false;
  
  fetch(\`/api/user/\${userId}\`)
    .then(res => res.json())
    .then(data => {
      if (!cancelled) setUser(data);  // Ignore if cancelled
    });
  
  return () => { cancelled = true; };
}, [userId]);

// ✅ FIX 2 - AbortController (modern)
useEffect(() => {
  const controller = new AbortController();
  
  fetch(\`/api/user/\${userId}\`, { signal: controller.signal })
    .then(res => res.json())
    .then(data => setUser(data))
    .catch(err => {
      if (err.name !== 'AbortError') throw err;
    });
  
  return () => controller.abort();
}, [userId]);`}
          </code>
        </div>

        <div style={{ background: '#f0e6ff', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>6. React 18 Strict Mode (Double Effect)</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// In development + Strict Mode, React 18 runs:
// 1. Effect
// 2. Cleanup
// 3. Effect again

// This is INTENTIONAL to catch bugs!
// Your effects must handle this correctly.

useEffect(() => {
  console.log('mount');
  return () => console.log('cleanup');
}, []);

// In dev, you'll see:
// "mount" → "cleanup" → "mount"

// In production: only "mount" once

// ✅ Write effects that handle multiple runs
// ✅ Use cleanup properly
// ✅ Don't rely on "runs once" behavior`}
          </code>
        </div>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>7. Dependency Array Guidelines</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ✅ Include ALL values from component scope used in effect
useEffect(() => {
  doSomething(count, user, name);
}, [count, user, name]);  // All referenced values

// ❌ Don't omit dependencies (causes bugs)
// ❌ Don't use objects/arrays directly (causes re-runs)

// For objects/arrays, extract specific values:
useEffect(() => {
  doSomething(user.id);  // Only use id
}, [user.id]);  // Depend on id, not whole object

// Or use useMemo to stabilize references:
const options = useMemo(() => ({
  mode: 'dark',
  theme: theme
}), [theme]);

useEffect(() => {
  setup(options);
}, [options]);  // Now stable

// ESLint plugin: eslint-plugin-react-hooks
// Warns about missing dependencies!`}
          </code>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>8. Best Practices Summary</h4>
          <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
            <li>✅ Always provide cleanup for subscriptions, timers, listeners</li>
            <li>✅ Use functional setState updates to avoid stale closures</li>
            <li>✅ Handle race conditions in async effects</li>
            <li>✅ Keep effects focused - one effect per concern</li>
            <li>✅ Use ESLint react-hooks plugin for dependency checks</li>
            <li>✅ Extract custom hooks for reusable effect logic</li>
            <li>❌ Don't use effects for event handling (use handlers)</li>
            <li>❌ Don't use effects for data transformation (do in render)</li>
            <li>❌ Don't make effect function async directly</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
