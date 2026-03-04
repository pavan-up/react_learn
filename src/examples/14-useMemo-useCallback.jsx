/**
 * useMemo & useCallback HOOKS
 * ===========================
 * Performance optimization hooks to prevent unnecessary re-computations and re-renders
 * 
 * useMemo SYNTAX: const memoizedValue = useMemo(() => computeValue(), [deps])
 * useCallback SYNTAX: const memoizedFn = useCallback(() => { }, [deps])
 * 
 * KEY CONCEPTS:
 * 1. useMemo: Memoizes computed VALUE
 * 2. useCallback: Memoizes FUNCTION reference
 * 3. Both re-compute only when dependencies change
 * 4. useCallback(fn, deps) === useMemo(() => fn, deps)
 * 5. Don't optimize prematurely - measure first!
 * 
 * WHEN TO USE useMemo:
 * ✅ Expensive calculations/computations
 * ✅ Preventing referential equality issues
 * ✅ Optimizing props passed to React.memo components
 * ✅ Dependencies of other hooks (useEffect, useMemo)
 * 
 * WHEN NOT TO USE useMemo:
 * ❌ Simple calculations (overhead > benefit)
 * ❌ Every single value (over-optimization)
 * ❌ Values that change frequently
 * ❌ Without measuring actual performance impact
 * 
 * WHEN TO USE useCallback:
 * ✅ Passing callbacks to optimized child components (React.memo)
 * ✅ Callbacks in dependency arrays of other hooks
 * ✅ Preventing effect re-runs
 * ✅ Event handlers passed to many children
 * 
 * WHEN NOT TO USE useCallback:
 * ❌ Simple event handlers not passed as props
 * ❌ Callbacks that change frequently
 * ❌ Without measured performance benefit
 * 
 * EDGE CASES & GOTCHAS:
 * 1. useMemo/useCallback add overhead - only optimize when needed!
 * 2. Referential equality: {} !== {} but memoized objects are ===
 * 3. Missing dependencies cause stale closures
 * 4. React.memo needed for callback optimization to work
 * 5. Don't rely on memoization for correctness (only performance)
 * 6. Profile before optimizing!
 */

import { useState, useMemo, useCallback, memo } from 'react';

// Expensive calculation function
function fibonacci(n) {
  console.log(`🔵 Computing fibonacci(${n})...`);
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Filter and sort function (expensive for large lists)
function filterAndSort(items, filter) {
  console.log('🟡 Filtering and sorting...');
  return items
    .filter(item => item.name.toLowerCase().includes(filter.toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name));
}

// Regular child component (re-renders on every parent render)
function RegularChild({ onClick, value }) {
  console.log('🔴 RegularChild rendered');
  return (
    <button onClick={onClick} style={{ margin: '5px' }}>
      Regular Button ({value})
    </button>
  );
}

// Memoized child component (only re-renders when props change)
const MemoizedChild = memo(function MemoizedChild({ onClick, value }) {
  console.log('🟢 MemoizedChild rendered');
  return (
    <button onClick={onClick} style={{ margin: '5px' }}>
      Memoized Button ({value})
    </button>
  );
});

// Example data
const generateItems = (count) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    name: `Item ${i}`,
    value: Math.random()
  }));
};

export default function UseMemoCallbackExample() {
  const [count, setCount] = useState(0);
  const [fibNumber, setFibNumber] = useState(10);
  const [items] = useState(() => generateItems(1000));
  const [filter, setFilter] = useState('');
  const [theme, setTheme] = useState('light');

  // ❌ WITHOUT useMemo - Recalculates on EVERY render (even when count changes)
  // const fibResult = fibonacci(fibNumber);  // Expensive!

  // ✅ WITH useMemo - Only recalculates when fibNumber changes
  const fibResult = useMemo(() => {
    return fibonacci(fibNumber);
  }, [fibNumber]);


  // ✅ useMemo for expensive filtering/sorting
  const filteredItems = useMemo(() => {
    return filterAndSort(items, filter);
  }, [items, filter]);

  // ❌ WITHOUT useCallback - New function on every render
  // const handleClick = () => setCount(count + 1);

  // ✅ WITH useCallback - Same function reference unless deps change
  const handleClick = useCallback(() => {
    setCount(c => c + 1);
  }, []); // No dependencies - function never changes

  const handleClickWithValue = useCallback(() => {
    setCount(count + 1);
  }, [count]); // Re-creates when count changes

  // ✅ useMemo for object/array to prevent referential changes
  const themeStyles = useMemo(() => ({
    background: theme === 'light' ? '#fff' : '#333',
    color: theme === 'light' ? '#000' : '#fff'
  }), [theme]);

  return (
    <div className="example-container">
      <h1>14 - useMemo & useCallback Hooks</h1>

      <div style={{ padding: '10px', background: '#fff3cd', borderRadius: '8px', marginBottom: '20px' }}>
        <strong>Check Console</strong> to see when expensive calculations run!
      </div>

      <section style={{ padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
        <h2>useMemo - Expensive Calculation</h2>
        
        <div style={{ marginBottom: '15px' }}>
          <label>
            Fibonacci Number: {fibNumber}
            <input 
              type="range"
              min="1"
              max="40"
              value={fibNumber}
              onChange={(e) => setFibNumber(Number(e.target.value))}
              style={{ marginLeft: '10px', width: '200px' }}
            />
          </label>
          <p style={{ fontSize: '18px', margin: '10px 0' }}>
            Fibonacci({fibNumber}) = <strong>{fibResult}</strong>
          </p>
        </div>

        <div>
          <p>Unrelated Counter: {count}</p>
          <button onClick={() => setCount(count + 1)}>
            Increment Counter
          </button>
          <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
            Without useMemo: Fibonacci recalculates even when just counter changes!<br />
            With useMemo: Fibonacci only recalculates when fibNumber changes.
          </p>
        </div>
      </section>

      <section style={{ padding: '15px', background: '#e3f2fd', borderRadius: '8px', marginTop: '20px' }}>
        <h2>useMemo - List Filtering/Sorting</h2>
        
        <input 
          type="text"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter items..."
          style={{ padding: '8px', width: '300px', marginBottom: '10px' }}
        />

        <p>Found {filteredItems.length} items (out of {items.length})</p>

        <div style={{ height: '200px', overflowY: 'auto', background: '#fff', padding: '10px', borderRadius: '5px' }}>
          {filteredItems.slice(0, 20).map(item => (
            <div key={item.id} style={{ padding: '5px' }}>
              {item.name}
            </div>
          ))}
          {filteredItems.length > 20 && <p>... and {filteredItems.length - 20} more</p>}
        </div>

        <p style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
          Check console - filtering only happens when filter text changes!
        </p>
      </section>

      <section style={{ padding: '15px', background: '#f3e5f5', borderRadius: '8px', marginTop: '20px' }}>
        <h2>useCallback - Function Memoization</h2>
        
        <p>Counter: {count}</p>
        <p style={{ fontSize: '12px', marginBottom: '10px' }}>
          Watch console to see when child components re-render:
        </p>

        <div style={{ marginBottom: '15px' }}>
          <h4>Without useCallback (always re-renders):</h4>
          <RegularChild 
            onClick={() => setCount(count + 1)} 
            value={count}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <h4>With useCallback + React.memo (optimized):</h4>
          <MemoizedChild 
            onClick={handleClick}
            value={count}
          />
          <p style={{ fontSize: '12px', color: '#666' }}>
            Re-renders only when value prop changes, not when parent re-renders!
          </p>
        </div>

        <button onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')} style={{ marginTop: '10px' }}>
          Toggle Theme (triggers parent re-render)
        </button>
      </section>

      <section style={{ padding: '15px', background: '#e8f5e9', borderRadius: '8px', marginTop: '20px' }}>
        <h2>useMemo for Object/Array References</h2>
        
        <div style={{ ...themeStyles, padding: '20px', borderRadius: '8px' }}>
          <p>Theme: {theme}</p>
          <p style={{ fontSize: '12px' }}>
            Without useMemo, this style object would be a new reference on every render,
            causing child components using React.memo to re-render unnecessarily.
          </p>
        </div>
      </section>

      <section className="edge-case" style={{ marginTop: '20px' }}>
        <h3>⚠️ Edge Cases, Common Mistakes & Best Practices</h3>

        <div style={{ background: '#f8d7da', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>1. Don't Optimize Everything</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ OVER-OPTIMIZATION - Adds overhead for no benefit
const value = useMemo(() => 2 + 2, []);  // Overkill!
const sum = useMemo(() => a + b, [a, b]);  // Adding two numbers is cheap

// ❌ Wrapping EVERYTHING in useMemo/useCallback
const name = useMemo(() => 'John', []);  // Unnecessary!
const onClick = useCallback(() => { }, []);  // May not help

// ✅ OPTIMIZE WHEN NEEDED - Measure first!
// Use React DevTools Profiler to identify bottlenecks
// Optimize expensive calculations, not simple operations

// Rule of thumb:
// - useMemo: Computation takes > 1ms
// - useCallback: Passing to memoized children or hook deps`}
          </code>
        </div>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>2. useMemo/useCallback Require React.memo</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ useCallback alone doesn't help
function Parent() {
  const handleClick = useCallback(() => { }, []);
  return <Child onClick={handleClick} />;
  // Child still re-renders on every Parent render!
}

// ✅ Need React.memo on Child
const Child = memo(function Child({ onClick }) {
  return <button onClick={onClick}>Click</button>;
  // Now Child only re-renders when onClick changes
});

// Without React.memo, useCallback adds overhead for no benefit!`}
          </code>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>3. Referential Equality</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// Why memoization helps:
{} === {}  // false - different references!
[] === []  // false

// Without useMemo:
function Parent() {
  const options = { mode: 'dark' };  // New object every render
  return <Child options={options} />;
  // Child re-renders even though options look the same
}

// With useMemo:
function Parent() {
  const options = useMemo(() => ({ mode: 'dark' }), []);
  return <Child options={options} />;
  // Same reference - Child doesn't re-render
}

// This matters for:
// - Props to React.memo components
// - useEffect dependencies
// - Custom hook dependencies`}
          </code>
        </div>

        <div style={{ background: '#d4edda', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>4. Missing Dependencies = Stale Values</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Missing dependency
const handleSubmit = useCallback(() => {
  sendData(formData);  // formData not in deps!
}, []);  // Stale formData!

// ✅ CORRECT - Include all dependencies
const handleSubmit = useCallback(() => {
  sendData(formData);
}, [formData]);

// Or extract what you need:
const handleSubmit = useCallback(() => {
  sendData(formData.email);
}, [formData.email]);  // Only depend on email

// ESLint plugin will warn about missing deps:
// eslint-plugin-react-hooks`}
          </code>
        </div>

        <div style={{ background: '#ffe6f0', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>5. useCallback vs useMemo</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// useCallback returns the function
const fn = useCallback(() => {
  doSomething();
}, [dep]);

// useMemo returns the result of calling the function
const value = useMemo(() => {
  return computeValue();
}, [dep]);

// They're equivalent for functions:
useCallback(fn, deps) === useMemo(() => fn, deps)

// Use useCallback for: functions
// Use useMemo for: values, arrays, objects, calculations`}
          </code>
        </div>

        <div style={{ background: '#f0e6ff', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>6. Don't Rely on Memoization for Correctness</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Relying on memo for correctness
const [value] = useState(expensiveCompute());
// If expensive compute has side effects, it's wrong!

// React may discard memoized values for memory management
// Memoization is ONLY for performance, not correctness

// ✅ Code should work without memoization
// Then add useMemo/useCallback for performance
function Component() {
  const value = useMemo(() => compute(), []));
  // Should work even if React discards memoized value
}`}
          </code>
        </div>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>7. Profiling and Measuring</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// Use React DevTools Profiler BEFORE optimizing
// 1. Open DevTools → Profiler tab
// 2. Start recording
// 3. Interact with your app
// 4. Stop recording
// 5. Look for:
//    - Components that render frequently
//    - Long render times
//    - Unnecessary re-renders

// Use console.time for expensive calculations:
console.time('filter');
const result = items.filter(expensiveFilter);
console.timeEnd('filter');  // "filter: 45.2ms"

// If < 1ms, probably don't need useMemo!

// Also consider React Scan tool for visualizing renders`}
          </code>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>8. Best Practices Summary</h4>
          <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
            <li>✅ Profile before optimizing - don't guess!</li>
            <li>✅ Use useMemo for expensive calculations only</li>
            <li>✅ Use useCallback with React.memo components</li>
            <li>✅ Include ALL dependencies in dependency array</li>
            <li>✅ Memoize objects/arrays passed as props/deps</li>
            <li>✅ Use React DevTools Profiler to find bottlenecks</li>
            <li>❌ Don't wrap every value/function (adds overhead)</li>
            <li>❌ Don't rely on memoization for correctness</li>
            <li>❌ Don't forget React.memo on child components</li>
            <li>❌ Don't optimize prematurely</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
