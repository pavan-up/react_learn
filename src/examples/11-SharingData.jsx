/**
 * SHARING DATA BETWEEN COMPONENTS
 * ================================
 * Multiple ways to share data between components
 * 
 * METHODS:
 * 1. Props (parent → child)
 * 2. Lifting state up (siblings through common parent)
 * 3. Context API (avoid prop drilling)
 * 4. Callback props (child → parent)
 * 
 * EDGE CASES & GOTCHAS:
 * 1. Props flow down, events flow up
 * 2. Context causes re-renders of all consumers
 * 3. Context default value only used when no Provider
 * 4. Prop drilling can be managed with context
 * 5. Don't overuse context for everything
 */

import { useState, createContext, useContext } from 'react';

// Create a context
const ThemeContext = createContext('light'); // default value
const UserContext = createContext(null);

export default function SharingData() {
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState({ name: 'Alice', role: 'admin' });

  return (
    <div className="example-container">
      <h1>11 - Sharing Data Between Components</h1>

      <Method1PropsExample />
      <Method2LiftingStateExample />
      
      {/* Method 3: Context API */}
      <ThemeContext.Provider value={theme}>
        <UserContext.Provider value={user}>
          <Method3ContextExample 
            theme={theme}
            setTheme={setTheme}
            user={user}
            setUser={setUser}
          />
        </UserContext.Provider>
      </ThemeContext.Provider>

      <Method4CallbacksExample />
      <EdgeCasesSection />
    </div>
  );
}

// Method 1: Props (Parent → Child)
function Method1PropsExample() {
  const [count, setCount] = useState(0);

  return (
    <section style={{ padding: '15px', background: '#e3f2fd', borderRadius: '8px', marginTop: '20px' }}>
      <h2>Method 1: Props (Parent → Child)</h2>
      <p>Parent count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment in Parent</button>
      
      <ChildWithProps count={count} />
      <ChildWithProps count={count} />
    </section>
  );
}

function ChildWithProps({ count }) {
  return (
    <div style={{ border: '2px solid #2196F3', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
      <strong>Child component:</strong> Received count = {count}
    </div>
  );
}

// Method 2: Lifting State Up
function Method2LiftingStateExample() {
  // State lives in parent, shared between siblings
  const [sharedValue, setSharedValue] = useState('');

  return (
    <section style={{ padding: '15px', background: '#f3e5f5', borderRadius: '8px', marginTop: '20px' }}>
      <h2>Method 2: Lifting State Up (Sibling Communication)</h2>
      <p>Shared value in parent: "{sharedValue}"</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '10px' }}>
        <SiblingInput value={sharedValue} onChange={setSharedValue} />
        <SiblingDisplay value={sharedValue} />
      </div>

      <div style={{ marginTop: '10px', background: '#fff', padding: '10px', borderRadius: '5px' }}>
        <small>
          💡 Both siblings communicate through their parent. 
          Input changes → Parent updates → Display re-renders.
        </small>
      </div>
    </section>
  );
}

function SiblingInput({ value, onChange }) {
  return (
    <div style={{ border: '2px solid #9c27b0', padding: '10px', borderRadius: '5px' }}>
      <strong>Sibling 1 (Input):</strong>
      <input 
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type here..."
        style={{ width: '100%', marginTop: '5px', padding: '5px' }}
      />
    </div>
  );
}

function SiblingDisplay({ value }) {
  return (
    <div style={{ border: '2px solid #9c27b0', padding: '10px', borderRadius: '5px' }}>
      <strong>Sibling 2 (Display):</strong>
      <p style={{ marginTop: '5px' }}>
        {value || <em>No value yet...</em>}
      </p>
    </div>
  );
}

// Method 3: Context API
function Method3ContextExample({ theme, setTheme, user, setUser }) {
  return (
    <section style={{ 
      padding: '15px', 
      background: theme === 'light' ? '#f5f5f5' : '#333',
      color: theme === 'light' ? '#000' : '#fff',
      borderRadius: '8px', 
      marginTop: '20px' 
    }}>
      <h2>Method 3: Context API (Avoid Prop Drilling)</h2>
      
      <div>
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          Toggle Theme (current: {theme})
        </button>
      </div>

      <div style={{ marginTop: '15px' }}>
        <DeeplyNestedComponent />
      </div>

      <div style={{ marginTop: '10px', background: theme === 'light' ? '#fff' : '#555', padding: '10px', borderRadius: '5px' }}>
        <small>
          💡 Context lets deeply nested components access theme without passing props through every level!
        </small>
      </div>
    </section>
  );
}

function DeeplyNestedComponent() {
  return (
    <div style={{ paddingLeft: '20px', borderLeft: '3px solid #4CAF50' }}>
      <p>→ Level 1</p>
      <LevelTwo />
    </div>
  );
}

function LevelTwo() {
  return (
    <div style={{ paddingLeft: '20px', borderLeft: '3px solid #FFC107' }}>
      <p>→ Level 2</p>
      <LevelThree />
    </div>
  );
}

function LevelThree() {
  const theme = useContext(ThemeContext);
  const user = useContext(UserContext);

  return (
    <div style={{ 
      paddingLeft: '20px', 
      borderLeft: '3px solid #F44336',
      padding: '10px',
      background: theme === 'light' ? '#fff' : '#444',
      borderRadius: '5px'
    }}>
      <p>→ Level 3 (deeply nested!)</p>
      <p><strong>Theme from context:</strong> {theme}</p>
      <p><strong>User from context:</strong> {user?.name} ({user?.role})</p>
      <small>No props passed through intermediate components! ✨</small>
    </div>
  );
}

// Method 4: Callbacks (Child → Parent)
function Method4CallbacksExample() {
  const [messages, setMessages] = useState([]);

  const handleMessageFromChild = (message) => {
    setMessages([...messages, { text: message, time: new Date().toLocaleTimeString() }]);
  };

  return (
    <section style={{ padding: '15px', background: '#e8f5e9', borderRadius: '8px', marginTop: '20px' }}>
      <h2>Method 4: Callbacks (Child → Parent)</h2>
      
      <ChildWithCallback onSendMessage={handleMessageFromChild} />

      <div style={{ marginTop: '15px', padding: '10px', background: '#fff', borderRadius: '5px' }}>
        <strong>Messages received from child:</strong>
        {messages.length === 0 ? (
          <p><em>No messages yet...</em></p>
        ) : (
          <ul>
            {messages.map((msg, index) => (
              <li key={index}>{msg.time}: {msg.text}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function ChildWithCallback({ onSendMessage }) {
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  return (
    <div style={{ border: '2px solid #4CAF50', padding: '10px', borderRadius: '5px' }}>
      <strong>Child Component:</strong>
      <div style={{ marginTop: '10px' }}>
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Type a message..."
          style={{ padding: '5px', marginRight: '10px' }}
        />
        <button onClick={handleSend}>Send to Parent</button>
      </div>
    </div>
  );
}

// Edge Cases
function EdgeCasesSection() {
  return (
    <section className="edge-case" style={{ marginTop: '20px' }}>
      <h3>⚠️ Data Sharing Edge Cases & Gotchas</h3>

      <div style={{ background: '#f8d7da', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
        <h4>1. Unidirectional Data Flow</h4>
        <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ✅ Data flows DOWN via props
<Child data={data} />

// ✅ Events flow UP via callbacks  
<Child onChange={(value) => setData(value)} />

// ❌ DON'T mutate props in child
function Child({ data }) {
  data.value = 10; // ERROR! Props are read-only
}`}
        </code>
      </div>

      <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
        <h4>2. Context Re-renders All Consumers</h4>
        <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// When context value changes, ALL consumers re-render
// Even if they only use part of the context value!

// ❌ Can cause performance issues
<Context.Provider value={{ user, theme, settings }}>
  // All consumers re-render when ANY value changes
</Context.Provider>

// ✅ Split into separate contexts if needed
<UserContext.Provider value={user}>
  <ThemeContext.Provider value={theme}>
    // Only re-renders when specific context changes
  </ThemeContext.Provider>
</UserContext.Provider>`}
        </code>
      </div>

      <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
        <h4>3. Context Default Value</h4>
        <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`const MyContext = createContext('default');

// Default value ONLY used when NO Provider exists
function Component() {
  const value = useContext(MyContext);
  // If no Provider above, value = 'default'
  // If Provider exists with value=null, value = null (not 'default'!)
}

// ❌ Common mistake: thinking null uses default
<MyContext.Provider value={null}>
  // useContext returns null, NOT 'default'!
</MyContext.Provider>`}
        </code>
      </div>

      <div style={{ background: '#d4edda', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
        <h4>4. Prop Drilling</h4>
        <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// Prop drilling = passing props through many levels
function App() {
  const user = { name: 'Alice' };
  return <Level1 user={user} />;
}

function Level1({ user }) {
  return <Level2 user={user} />; // Just passing through
}

function Level2({ user }) {
  return <Level3 user={user} />; // Just passing through
}

function Level3({ user }) {
  return <div>{user.name}</div>; // Finally used here!
}

// ✅ Solution: Use Context or component composition`}
        </code>
      </div>

      <div style={{ background: '#ffe6f0', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
        <h4>5. Don't Overuse Context</h4>
        <p>Context is not a replacement for all prop passing!</p>
        <ul style={{ fontSize: '14px' }}>
          <li>✅ Use context for: theme, auth, language, deep trees</li>
          <li>❌ DON'T use context for: frequently changing values, simple parent-child</li>
          <li>Consider: composition, children prop, or just passing props</li>
        </ul>
      </div>

      <div style={{ background: '#f0e6ff', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
        <h4>6. Context with Memoization</h4>
        <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ Creates new object every render → all consumers re-render
<Context.Provider value={{ user, logout }}>

// ✅ Memoize the value
const contextValue = useMemo(() => ({ user, logout }), [user, logout]);
<Context.Provider value={contextValue}>`}
        </code>
      </div>
    </section>
  );
}
