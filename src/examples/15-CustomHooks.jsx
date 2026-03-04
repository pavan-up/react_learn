/**
 * CUSTOM HOOKS
 * ============
 * Create reusable stateful logic by extracting component logic into reusable functions
 * 
 * KEY CONCEPTS:
 * 1. Custom hooks are JavaScript functions starting with "use"
 * 2. Can call other hooks (useState, useEffect, etc.)
 * 3. Share logic, not state (each call has independent state)
 * 4. Follow same rules as built-in hooks
 * 5. Extract common patterns into reusable hooks
 * 
 * WHEN TO CREATE CUSTOM HOOKS:
 * ✅ Duplicated stateful logic across components
 * ✅ Complex logic that can be abstracted
 * ✅ Side effects that follow a pattern
 * ✅ Form handling, data fetching, subscriptions
 * ✅ Browser API wrappers (localStorage, geolocation, etc.)
 * 
 * WHEN NOT TO CREATE CUSTOM HOOKS:
 * ❌ Logic is only used once
 * ❌ Simple calculations (use regular functions)
 * ❌ No state or effects involved
 * ❌ Over-abstracting simple code
 * 
 * NAMING CONVENTIONS:
 * - MUST start with "use" (enforced by linter)
 * - Use descriptive names (useLocalStorage, useWindowSize)
 * - Return arrays for 2 values [value, setter]
 * - Return objects for 3+ values { data, loading, error }
 * 
 * EDGE CASES & GOTCHAS:
 * 1. Custom hooks can call other hooks
 * 2. Each component using the hook gets independent state
 * 3. Can't be called conditionally (same rules as hooks)
 * 4. Can return any value (not just JSX)
 * 5. Can accept any parameters
 * 6. Great for testing - test hook separately from component
 */

import { useState, useEffect, useCallback, useRef } from 'react';

// ========== CUSTOM HOOKS ==========

// 1. useLocalStorage - Sync state with localStorage
function useLocalStorage(key, initialValue) {
  // Initialize state with value from localStorage or initialValue
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error loading ${key} from localStorage:`, error);
      return initialValue;
    }
  });

  // Update localStorage when state changes
  const setValue = useCallback((value) => {
    try {
      // Allow value to be a function (like useState)
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error saving ${key} to localStorage:`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue];
}

// 2. useWindowSize - Track window dimensions
function useWindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    }

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
}

// 3. useFetch - Data fetching with loading and error states
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const json = await response.json();
        
        if (!cancelled) {
          setData(json);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      cancelled = true;
    };
  }, [url]);

  return { data, loading, error };
}

// 4. useDebounce - Debounce a value
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

// 5. usePrevious - Get previous value
function usePrevious(value) {
  const ref = useRef();
  
  useEffect(() => {
    ref.current = value;
  }, [value]);
  
  return ref.current;
}

// 6. useToggle - Boolean toggle with utility functions
function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => {
    setValue(v => !v);
  }, []);

  const setTrue = useCallback(() => {
    setValue(true);
  }, []);

  const setFalse = useCallback(() => {
    setValue(false);
  }, []);

  return [value, { toggle, setTrue, setFalse, setValue }];
}

// 7. useInterval - setInterval hook
function useInterval(callback, delay) {
  const savedCallback = useRef();

  // Remember the latest callback
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  // Set up the interval
  useEffect(() => {
    if (delay === null) return;

    function tick() {
      savedCallback.current();
    }

    const id = setInterval(tick, delay);
    return () => clearInterval(id);
  }, [delay]);
}

// 8. useOnClickOutside - Detect clicks outside element
function useOnClickOutside(ref, handler) {
  useEffect(() => {
    const listener = (event) => {
      if (!ref.current || ref.current.contains(event.target)) {
        return;
      }
      handler(event);
    };

    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, handler]);
}

// ========== DEMO COMPONENTS ==========

function LocalStorageDemo() {
  const [name, setName] = useLocalStorage('userName', '');
  const [count, setCount] = useLocalStorage('userCount', 0);

  return (
    <section style={{ padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
      <h2>useLocalStorage Hook</h2>
      
      <div style={{ marginBottom: '10px' }}>
        <input 
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          style={{ padding: '5px', width: '200px' }}
        />
        <p>Stored name: {name}</p>
      </div>

      <div>
        <button onClick={() => setCount(c => c + 1)}>
          Increment: {count}
        </button>
        <button onClick={() => setCount(0)} style={{ marginLeft: '10px' }}>
          Reset
        </button>
      </div>

      <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
        Refresh the page - your data persists in localStorage!
      </p>
    </section>
  );
}

function WindowSizeDemo() {
 const { width, height } = useWindowSize();

  return (
    <section style={{ padding: '15px', background: '#e3f2fd', borderRadius: '8px', marginTop: '20px' }}>
      <h2>useWindowSize Hook</h2>
      <p style={{ fontSize: '24px' }}>
        {width} x {height}
      </p>
      <p style={{ fontSize: '12px' }}>Resize your browser to see it update!</p>
    </section>
  );
}

function FetchDemo() {
  const [userId, setUserId] = useState(1);
  const { data, loading, error } = useFetch(`https://jsonplaceholder.typicode.com/users/${userId}`);

  return (
    <section style={{ padding: '15px', background: '#f3e5f5', borderRadius: '8px', marginTop: '20px' }}>
      <h2>useFetch Hook</h2>
      
      <div style={{ marginBottom: '10px' }}>
        <button onClick={() => setUserId(id => Math.max(1, id - 1))}>Previous</button>
        <span style={{ margin: '0 10px' }}>User {userId}</span>
        <button onClick={() => setUserId(id => Math.min(10, id + 1))}>Next</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {data && (
        <div style={{ background: '#fff', padding: '10px', borderRadius: '5px' }}>
          <h4>{data.name}</h4>
          <p>Email: {data.email}</p>
          <p>Phone: {data.phone}</p>
          <p>Website: {data.website}</p>
        </div>
      )}
    </section>
  );
}

function DebounceDemo() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [searchCount, setSearchCount] = useState(0);

  useEffect(() => {
    if (debouncedSearchTerm) {
      setSearchCount(c => c + 1);
      console.log(`Searching for: ${debouncedSearchTerm}`);
    }
  }, [debouncedSearchTerm]);

  return (
    <section style={{ padding: '15px', background: '#e8f5e9', borderRadius: '8px', marginTop: '20px' }}>
      <h2>useDebounce Hook</h2>
      
      <input 
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Type to search..."
        style={{ padding: '8px', width: '300px' }}
      />

      <p>Immediate value: {searchTerm}</p>
      <p>Debounced value (500ms): {debouncedSearchTerm}</p>
      <p>API calls made: {searchCount}</p>

      <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
        The search only triggers 500ms after you stop typing, reducing API calls!
      </p>
    </section>
  );
}

function PreviousDemo() {
  const [count, setCount] = useState(0);
  const previousCount = usePrevious(count);

  return (
    <section style={{ padding: '15px', background: '#fff3e0', borderRadius: '8px', marginTop: '20px' }}>
      <h2>usePrevious Hook</h2>
      
      <p>Current: {count}</p>
      <p>Previous: {previousCount}</p>
      
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)} style={{ marginLeft: '10px' }}>
        Decrement
      </button>
    </section>
  );
}

function ToggleDemo() {
  const [isOpen, { toggle, setTrue, setFalse }] = useToggle(false);

  return (
    <section style={{ padding: '15px', background: '#fce4ec', borderRadius: '8px', marginTop: '20px' }}>
      <h2>useToggle Hook</h2>
      
      <p>Modal is: {isOpen ? '🟢 Open' : '🔴 Closed'}</p>
      
      <button onClick={toggle}>Toggle</button>
      <button onClick={setTrue} style={{ marginLeft: '10px' }}>Open</button>
      <button onClick={setFalse} style={{ marginLeft: '10px' }}>Close</button>

      {isOpen && (
        <div style={{ 
          marginTop: '10px', 
          padding: '20px', 
          background: '#fff', 
          borderRadius: '8px',
          border: '2px solid #e91e63'
        }}>
          <h3>Modal Content</h3>
          <p>This is a modal dialog!</p>
        </div>
      )}
    </section>
  );
}

function IntervalDemo() {
  const [count, setCount] = useState(0);
  const [delay, setDelay] = useState(1000);
  const [isRunning, setIsRunning] = useState(true);

  useInterval(() => {
    setCount(c => c + 1);
  }, isRunning ? delay : null);

  return (
    <section style={{ padding: '15px', background: '#e8f5e9', borderRadius: '8px', marginTop: '20px' }}>
      <h2>useInterval Hook</h2>
      
      <p style={{ fontSize: '32px', textAlign: 'center' }}>{count}</p>

      <div>
        <button onClick={() => setIsRunning(!isRunning)}>
          {isRunning ? 'Pause' : 'Start'}
        </button>
        <button onClick={() => setCount(0)} style={{ marginLeft: '10px' }}>
          Reset
        </button>
      </div>

      <div style={{ marginTop: '10px' }}>
        <label>
          Delay: {delay}ms
          <input 
            type="range"
            min="100"
            max="2000"
            step="100"
            value={delay}
            onChange={(e) => setDelay(Number(e.target.value))}
            style={{ marginLeft: '10px', width: '200px' }}
          />
        </label>
      </div>
    </section>
  );
}

function ClickOutsideDemo() {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef();

  useOnClickOutside(ref, () => {
    setIsOpen(false);
  });

  return (
    <section style={{ padding: '15px', background: '#fff3e0', borderRadius: '8px', marginTop: '20px' }}>
      <h2>useOnClickOutside Hook</h2>
      
      <button onClick={() => setIsOpen(true)}>
        Open Dropdown
      </button>

      {isOpen && (
        <div 
          ref={ref}
          style={{ 
            marginTop: '10px', 
            padding: '20px', 
            background: ' #fff', 
            borderRadius: '8px',
            border: '2px solid #ff9800'
          }}
        >
          <p>Click outside this box to close it!</p>
          <p>Dropdown content here...</p>
        </div>
      )}

      <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
        Click outside the dropdown to close it automatically!
      </p>
    </section>
  );
}

export default function CustomHooksExample() {
  return (
    <div className="example-container">
      <h1>15 - Custom Hooks</h1>

      <p style={{ marginBottom: '20px' }}>
        Custom hooks let you extract component logic into reusable functions.
        Each component using a custom hook gets its own independent state!
      </p>

      <LocalStorageDemo />
      <WindowSizeDemo />
      <FetchDemo />
      <DebounceDemo />
      <PreviousDemo />
      <ToggleDemo />
      <IntervalDemo />
      <ClickOutsideDemo />

      <section className="edge-case" style={{ marginTop: '20px' }}>
        <h3>⚠️ Edge Cases, Common Mistakes & Best Practices</h3>

        <div style={{ background: '#f8d7da', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>1. Custom Hooks MUST Start with "use"</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Doesn't start with "use"
function getWindowSize() {  // Won't work!
  const [size, setSize] = useState(...);  // Error!
  return size;
}

// ✅ CORRECT - Starts with "use"
function useWindowSize() {
  const [size, setSize] = useState(...);
  return size;
}

// Naming enforced by ESLint react-hooks plugin
// This allows React to enforce hook rules`}
          </code>
        </div>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>2. Each Component Gets Independent State</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`function useCounter() {
  const [count, setCount] = useState(0);
  return [count, setCount];
}

function ComponentA() {
  const [count, setCount] = useCounter();
  // ComponentA has its OWN count
}

function ComponentB() {
  const [count, setCount] = useCounter();
  // ComponentB has its OWN count (independent!)
}

// Custom hooks share LOGIC, not STATE
// Use Context if you need shared state`}
          </code>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>3. Return Values Convention</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// For 2 values: return array (like useState)
function useToggle() {
  const [value, setValue] = useState(false);
  const toggle = () => setValue(v => !v);
  return [value, toggle];  // Array
}
const [isOpen, toggleOpen] = useToggle();

// For 3+ values: return object
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  return { data, loading, error };  // Object
}
const { data, loading, error } = useFetch(url);

// Array: Flexible naming
// Object: Fixed names, can destructure selectively`}
          </code>
        </div>

        <div style={{ background: '#d4edda', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>4. Testing Custom Hooks</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// Use @testing-library/react-hooks
import { renderHook, act } from '@testing-library/react-hooks';

test('useCounter increments', () => {
  const { result } = renderHook(() => useCounter());
  
  expect(result.current.count).toBe(0);
  
  act(() => {
    result.current.increment();
  });
  
  expect(result.current.count).toBe(1);
});

// Benefits:
// - Test logic separately from UI
// - Faster tests (no DOM rendering)
// - Easier to cover edge cases`}
          </code>
        </div>

        <div style={{ background: '#ffe6f0', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>5. Custom Hooks Can Call Other Hooks</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ✅ Custom hooks can use any built-in or custom hooks
function useUserData(userId) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const prevUserId = usePrevious(userId);  // Another custom hook!
  
  useEffect(() => {
    // ...
  }, [userId]);
  
  return { user, loading, prevUserId };
}

// Compose hooks to build complex functionality
function useAuth() {
  const user = useUserData();
  const localStorage = useLocalStorage('token');
  const navigate = useNavigate();  // From react-router
  
  // Combine multiple hooks
  return { user, ...localStorage, navigate };
}`}
          </code>
        </div>

        <div style={{ background: '#f0e6ff', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>6. Don't Call Hooks Conditionally</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Conditional hook call
function useSomething(condition) {
  if (condition) {
    const [value] = useState(0);  // ERROR!
    return value;
  }
  return null;
}

// ✅ CORRECT - Hook always called, condition inside
function useSomething(condition) {
  const [value, setValue] = useState(0);
  
  useEffect(() => {
    if (condition) {
      // Conditional logic inside effect
    }
  }, [condition]);
  
  return condition ? value : null;
}

// Same rules as built-in hooks apply!`}
          </code>
        </div>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>7. Common Custom Hook Patterns</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// 1. Form handling
useForm({ initialValues, onSubmit, validate })

// 2. Data fetching
useFetch(url, options)
useQuery(key, fetcher)

// 3. Browser APIs
useLocalStorage(key, initialValue)
useSessionStorage(key, initialValue)
useMediaQuery('(min-width: 768px)')
useGeolocation()

// 4. Event listeners
useEventListener('scroll', handler)
useKeyPress('Escape')
useClickOutside(ref, handler)

// 5. Timers
useInterval(callback, delay)
useTimeout(callback, delay)
useDebounce(value, delay)

// 6. State management
useToggle(initialValue)
useCounter(initialValue)
usePrevious(value)
useArray(initialArray)

// 7. Async operations
useAsync(asyncFunction)
usePromise(promise)`}
          </code>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>8. Best Practices Summary</h4>
          <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
            <li>✅ Start name with "use" (enforced by linter)</li>
            <li>✅ Extract duplicated stateful logic</li>
            <li>✅ Return arrays for 2 values, objects for 3+</li>
            <li>✅ Test hooks separately using testing-library</li>
            <li>✅ Compose hooks to build complex functionality</li>
            <li>✅ Follow same rules as built-in hooks</li>
            <li>✅ Document parameters and return values</li>
            <li>❌ Don't create hooks for non-stateful logic (use functions)</li>
            <li>❌ Don't call hooks conditionally</li>
            <li>❌ Don't over-abstract (keep it simple)</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
