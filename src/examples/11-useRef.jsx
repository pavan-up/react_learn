/**
 * useRef HOOK
 * ===========
 * Create a mutable reference that persists across renders
 * 
 * SYNTAX: const ref = useRef(initialValue)
 * 
 * KEY CONCEPTS:
 * 1. Returns object with .current property: { current: value }
 * 2. Mutating .current does NOT trigger re-render
 * 3. Persists across renders (like instance variable)
 * 4. Commonly used for DOM references
 * 5. Can store any mutable value (timers, previous values, etc.)
 * 
 * WHEN TO USE:
 * ✅ Accessing DOM elements directly
 * ✅ Storing mutable values that don't affect rendering
 * ✅ Keeping previous values between renders
 * ✅ Storing timer IDs, animation frame IDs
 * ✅ Preventing unnecessary re-renders
 * ✅ Tracking if component is mounted
 * 
 * WHEN NOT TO USE:
 * ❌ For values that should trigger re-renders (use useState)
 * ❌ For values displayed in JSX (use useState)
 * ❌ During rendering (refs should be used in effects/handlers)
 * 
 * useRef vs useState:
 * - useState: Triggers re-render when changed, for UI state
 * - useRef: No re-render when changed, for non-UI values
 * 
 * EDGE CASES & GOTCHAS:
 * 1. Don't read/write refs during render (use useEffect instead)
 * 2. Ref changes don't trigger re-renders
 * 3. Refs to DOM elements are null initially (set after mount)
 * 4. Can't use refs in conditionals before element rendered
 * 5. Forwarding refs requires forwardRef
 * 6. Callback refs for dynamic scenarios
 */

import { useState, useRef, useEffect } from 'react';

export default function UseRefExample() {
  const [count, setCount] = useState(0);
  const [inputValue, setInputValue] = useState('');

  // DOM refs
  const inputRef = useRef(null);
  const videoRef = useRef(null);
  const divRef = useRef(null);

  // Value refs (non-DOM)
  const renderCount = useRef(0);
  const previousCount = useRef(0);
  const timerIdRef = useRef(null);
  const isMountedRef = useRef(false);

  // Track render count (doesn't cause re-render)
  useEffect(() => {
    renderCount.current++;
    console.log(`Component rendered ${renderCount.current} times`);
  });

  // Track previous value
  useEffect(() => {
    previousCount.current = count;
  }, [count]);

  // Track if mounted
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // Focus input
  function handleFocus() {
    inputRef.current?.focus();
  }

  // Scroll to div
  function handleScroll() {
    divRef.current?.scrollIntoView({ behavior: 'smooth' });
  }

  // Video controls
  function playVideo() {
    videoRef.current?.play();
  }

  function pauseVideo() {
    videoRef.current?.pause();
  }

  // Timer using ref
  function startTimer() {
    if (timerIdRef.current) return; // Already running

    timerIdRef.current = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);
  }

  function stopTimer() {
    if (timerIdRef.current) {
      clearInterval(timerIdRef.current);
      timerIdRef.current = null;
    }
  }

  return (
    <div className="example-container">
      <h1>11 - useRef Hook</h1>

      <div style={{ padding: '10px', background: '#fff3cd', borderRadius: '8px', marginBottom: '20px' }}>
        <strong>Render Count:</strong> {renderCount.current} (updates without re-rendering!)
      </div>

      <section style={{ padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
        <h2>DOM Reference - Input Focus</h2>
        
        <input 
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type something..."
          style={{ padding: '5px', width: '200px' }}
        />
        
        <button onClick={handleFocus} style={{ marginLeft: '10px' }}>
          Focus Input
        </button>

        <p style={{ fontSize: '12px', marginTop: '10px' }}>
          Click the button to programmatically focus the input!
        </p>
      </section>

      <section style={{ padding: '15px', background: '#e3f2fd', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Storing Previous Values</h2>
        
        <p style={{ fontSize: '24px' }}>
          Current: {count}
        </p>
        <p style={{ fontSize: '18px', color: '#666' }}>
          Previous: {previousCount.current}
        </p>
        
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)} style={{ marginLeft: '10px' }}>
          Decrement
        </button>
      </section>

      <section style={{ padding: '15px', background: '#f3e5f5', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Timer ID Storage</h2>
        
        <p>Count: {count}</p>
        
        <button onClick={startTimer}>Start Timer</button>
        <button onClick={stopTimer} style={{ marginLeft: '10px' }}>
          Stop Timer
        </button>
        <button onClick={() => setCount(0)} style={{ marginLeft: '10px' }}>
          Reset
        </button>

        <p style={{ fontSize: '12px', marginTop: '10px' }}>
          Timer ID stored in ref - no re-render when storing/clearing!
        </p>
      </section>

      <section style={{ padding: '15px', background: '#e8f5e9', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Scroll to Element</h2>
        
        <button onClick={handleScroll}>
          Scroll to Target Div
        </button>

        <div style={{ height: '300px', marginTop: '20px', overflowY: 'auto', border: '2px solid #ccc', padding: '10px' }}>
          <p>Scroll content...</p>
          <p>Keep scrolling...</p>
          <p>Almost there...</p>
          <div 
            ref={divRef}
            style={{ 
              background: '#c8e6c9', 
              padding: '20px', 
              margin: '20px 0',
              borderRadius: '8px',
              border: '3px solid #4caf50'
            }}
          >
            🎯 Target Div - You found me!
          </div>
          <p>More content...</p>
          <p>Even more content...</p>
        </div>
      </section>

      <section style={{ padding: '15px', background: '#fff3e0', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Video Controls with Ref</h2>
        
        <video 
          ref={videoRef}
          width="400"
          style={{ display: 'block', marginBottom: '10px', borderRadius: '8px' }}
          src="https://www.w3schools.com/html/mov_bbb.mp4"
        />
        
        <button onClick={playVideo}>Play</button>
        <button onClick={pauseVideo} style={{ marginLeft: '10px' }}>
          Pause
        </button>
      </section>

      <section className="edge-case" style={{ marginTop: '20px' }}>
        <h3>⚠️ Edge Cases, Common Mistakes & Best Practices</h3>

        <div style={{ background: '#f8d7da', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>1. Don't Read/Write Refs During Render</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Don't use refs during render
function Component() {
  const ref = useRef(0);
  ref.current++;  // BAD! Side effect during render
  return <div>{ref.current}</div>;
}

// ✅ CORRECT - Use refs in effects or event handlers
function Component() {
  const ref = useRef(0);
  
  useEffect(() => {
    ref.current++;  // OK in effect
  });
  
  const handleClick = () => {
    ref.current++;  // OK in event handler
  };
  
  return <button onClick={handleClick}>Click</button>;
}`}
          </code>
        </div>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>2. Refs Are Null Initially</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Ref is null before mount
function Component() {
  const ref = useRef(null);
  ref.current.focus();  // ERROR! ref.current is null
  return <input ref={ref} />;
}

// ✅ CORRECT - Use in effect (after mount)
function Component() {
  const ref = useRef(null);
  
  useEffect(() => {
    ref.current?.focus();  // OK, element exists now
  }, []);
  
  return <input ref={ref} />;
}

// ✅ CORRECT - Use in event handler
function Component() {
  const ref = useRef(null);
  
  const handleClick = () => {
    ref.current?.focus();  // OK, element exists
  };
  
  return (
    <>
      <input ref={ref} />
      <button onClick={handleClick}>Focus</button>
    </>
  );
}`}
          </code>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>3. useRef vs useState - When to Use Which</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ✅ useState - For values that affect UI
const [count, setCount] = useState(0);
return <div>{count}</div>;  // Shows in UI

// ✅ useRef - For values that don't affect UI
const countRef = useRef(0);
countRef.current++;
return <div>Hello</div>;  // Count not shown

// Use useState when:
// - Value is displayed in JSX
// - Changes should trigger re-render
// - Form inputs, toggles, UI state

// Use useRef when:
// - DOM element reference
// - Timer IDs, animation frames
// - Previous values
// - Mutable values that don't affect render
// - Instance variables`}
          </code>
        </div>

        <div style={{ background: '#d4edda', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>4. Callback Refs (Advanced)</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// For dynamic scenarios, use callback ref
function Component() {
  const [height, setHeight] = useState(0);
  
  // Callback ref - called with DOM node
  const measureRef = useCallback(node => {
    if (node !== null) {
      setHeight(node.getBoundingClientRect().height);
    }
  }, []);
  
  return (
    <>
      <div ref={measureRef}>
        Measure me!
      </div>
      <p>Height: {height}px</p>
    </>
  );
}

// Callback ref is called when:
// - Element mounts (with node)
// - Element unmounts (with null)
// - Ref function changes`}
          </code>
        </div>

        <div style={{ background: '#ffe6f0', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>5. Forwarding Refs to Child Components</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ Can't pass ref as prop directly
function Parent() {
  const ref = useRef();
  return <Child ref={ref} />;  // ERROR!
}

// ✅ Use forwardRef
import { forwardRef } from 'react';

const Child = forwardRef((props, ref) => {
  return <input ref={ref} />;
});

function Parent() {
  const inputRef = useRef();
  
  const focusChild = () => {
    inputRef.current?.focus();
  };
  
  return (
    <>
      <Child ref={inputRef} />
      <button onClick={focusChild}>Focus Child</button>
    </>
  );
}`}
          </code>
        </div>

        <div style={{ background: '#f0e6ff', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>6. Ref vs Cleanup in useEffect</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ✅ Use ref to track mounted state
function Component() {
  const isMounted = useRef(false);
  
  useEffect(() => {
    isMounted.current = true;
    
    fetchData().then(data => {
      if (isMounted.current) {
        setData(data);  // Only if still mounted
      }
    });
    
    return () => {
      isMounted.current = false;
    };
  }, []);
}

// ✅ Store cleanup functions in ref
function Component() {
  const cleanupRef = useRef(null);
  
  const subscribe = () => {
    const unsubscribe = api.subscribe(data =>  setData(data));
    cleanupRef.current = unsubscribe;
  };
  
  const unsubscribe = () => {
    cleanupRef.current?.();
    cleanupRef.current = null;
  };
  
  return (
    <>
      <button onClick={subscribe}>Subscribe</button>
      <button onClick={unsubscribe}>Unsubscribe</button>
    </>
  );
}`}
          </code>
        </div>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>7. Common useRef Patterns</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// Pattern 1: Track previous value
function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}

// Pattern 2: Interval that doesn't cause re-renders
const intervalRef = useRef(null);
intervalRef.current = setInterval(() => { }, 1000);

// Pattern 3: Storing latest callback
const callbackRef = useRef(callback);
useEffect(() => {
  callbackRef.current = callback;
});

// Pattern 4: Focus management
const firstInputRef = useRef(null);
useEffect(() => {
  firstInputRef.current?.focus();
}, []);

// Pattern 5: Scroll position
const scrollRef = useRef(0);
useEffect(() => {
  const handleScroll = () => {
    scrollRef.current = window.scrollY;
  };
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);`}
          </code>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>8. Best Practices Summary</h4>
          <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
            <li>✅ Use refs for DOM access, timers, mutable values</li>
            <li>✅ Always use optional chaining (?.) with DOM refs</li>
            <li>✅ Access refs in effects/handlers, not during render</li>
            <li>✅ Use forwardRef when passing refs to child components</li>
            <li>✅ Consider callback refs for dynamic/conditional scenarios</li>
            <li>❌ Don't read/write refs during render (side effects)</li>
            <li>❌ Don't use refs for values that should trigger renders</li>
            <li>❌ Don't pass ref as regular prop (use forwardRef)</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
