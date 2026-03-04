/**
 * useContext HOOK
 * ===============
 * Access context values without prop drilling
 * 
 * SYNTAX: const value = useContext(MyContext)
 * 
 * KEY CONCEPTS:
 * 1. Consumes context created with createContext
 * 2. Subscribes component to context changes
 * 3. Re-renders when context value changes
 * 4. Alternative to prop drilling
 * 5. Must be used with Context.Provider
 * 
 * WHEN TO USE:
 * ✅ Sharing global/semi-global state (theme, user, language)
 * ✅ Avoiding prop drilling through many levels
 * ✅ Providing configuration to entire tree
 * ✅ Dependency injection pattern
 * ✅ Feature flags, permissions
 * 
 * WHEN NOT TO USE:
 * ❌ Frequently changing values (causes many re-renders)
 * ❌ As a full state management solution (consider Redux/Zustand)
 * ❌ For values that only few components need
 * ❌ Passing callbacks that don't change (use props)
 * 
 * CONTEXT vs PROPS:
 * - Props: Explicit, traceable, flexible
 * - Context: Implicit, cleaner for deep trees, less flexible
 * 
 * EDGE CASES & GOTCHAS:
 * 1. Every re-render of Provider re-renders all consumers
 * 2. Optimize with useMemo/careful value management
 * 3. Default value only used when NO provider exists
 * 4. Can't partially subscribe (whole value triggers re-render)
 * 5. Context is NOT about state management (pair with useState/useReducer)
 * 6. Multiple contexts can be nested
 */

import { createContext, useContext, useState, useMemo } from 'react';

// Create contexts
const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {}
});

const UserContext = createContext(null);

const SettingsContext = createContext({
  fontSize: 16,
  language: 'en',
  notifications: true
});

// Theme Provider Component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  // Memoize value to prevent unnecessary re-renders
  const value = useMemo(() => ({
    theme,
    toggleTheme: () => setTheme(t => t === 'light' ? 'dark' : 'light')
  }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// User Provider Component
function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    role: 'admin'
  });

  const value = useMemo(() => ({
    user,
    updateUser: (updates) => setUser(prev => ({ ...prev, ...updates })),
    logout: () => setUser(null)
  }), [user]);

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

// Settings Provider Component
function SettingsProvider({ children }) {
  const [settings, setSettings] = useState({
    fontSize: 16,
    language: 'en',
    notifications: true
  });

  const value = useMemo(() => ({
    settings,
    updateSettings: (updates) => setSettings(prev => ({ ...prev, ...updates }))
  }), [settings]);

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}

// Custom hooks for easier consumption
function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
}

function useSettings() {
  const context = useContext(SettingsContext);
  return context;
}

// Components that consume context
function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user } = useUser();

  return (
    <div style={{ 
      padding: '15px', 
      background: theme === 'light' ? '#f5f5f5' : '#333',
      color: theme === 'light' ? '#000' : '#fff',
      borderRadius: '8px',
      marginBottom: '20px'
    }}>
      <h2>Header Component</h2>
      <p>Welcome, {user?.name}!</p>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
    </div>
  );
}

function UserProfile() {
  const { user, updateUser } = useUser();
  const [name, setName] = useState(user?.name || '');

  const handleSave = () => {
    updateUser({ name });
  };

  return (
    <div style={{ padding: '15px', background: '#e3f2fd', borderRadius: '8px', marginBottom: '20px' }}>
      <h3>User Profile</h3>
      <div>
        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Role:</strong> {user?.role}</p>
      </div>
      <div style={{ marginTop: '10px' }}>
        <input 
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: '5px', marginRight: '10px' }}
        />
        <button onClick={handleSave}>Update Name</button>
      </div>
    </div>
  );
}

function SettingsPanel() {
  const { theme } = useTheme();
  const { settings, updateSettings } = useSettings();

  return (
    <div style={{ 
      padding: '15px', 
      background: theme === 'light' ? '#f3e5f5' : '#424242',
      color: theme === 'light' ? '#000' : '#fff',
      borderRadius: '8px',
      marginBottom: '20px'
    }}>
      <h3>Settings Panel</h3>
      
      <div style={{ marginTop: '10px' }}>
        <label>
          Font Size: {settings.fontSize}px
          <input 
            type="range"
            min="12"
            max="24"
            value={settings.fontSize}
            onChange={(e) => updateSettings({ fontSize: Number(e.target.value) })}
            style={{ marginLeft: '10px', width: '200px' }}
          />
        </label>
      </div>

      <div style={{ marginTop: '10px' }}>
        <label>
          Language:
          <select 
            value={settings.language}
            onChange={(e) => updateSettings({ language: e.target.value })}
            style={{ marginLeft: '10px', padding: '5px' }}
          >
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
          </select>
        </label>
      </div>

      <div style={{ marginTop: '10px' }}>
        <label>
          <input 
            type="checkbox"
            checked={settings.notifications}
            onChange={(e) => updateSettings({ notifications: e.target.checked })}
          />
          {' '}Enable Notifications
        </label>
      </div>
    </div>
  );
}

function ContentArea() {
  const { theme } = useTheme();
  const { settings } = useSettings();

  return (
    <div style={{ 
      padding: '15px', 
      background: theme === 'light' ? '#e8f5e9' : '#2e2e2e',
      color: theme === 'light' ? '#000' : '#fff',
      borderRadius: '8px',
      fontSize: `${settings.fontSize}px`
    }}>
      <h3>Content Area</h3>
      <p>This component consumes both Theme and Settings context.</p>
      <p>Current theme: <strong>{theme}</strong></p>
      <p>Font size: <strong>{settings.fontSize}px</strong></p>
      <p>Language: <strong>{settings.language}</strong></p>
      <p>Notifications: <strong>{settings.notifications ? 'On' : 'Off'}</strong></p>
    </div>
  );
}

// Main component with all providers
export default function UseContextExample() {
  return (
    <ThemeProvider>
      <UserProvider>
        <SettingsProvider>
          <div className="example-container">
            <h1>12 - useContext Hook</h1>

            <p style={{ marginBottom: '20px' }}>
              This example demonstrates multiple contexts working together.
              Change settings in one component and see updates everywhere!
            </p>

            <Header />
            <UserProfile />
            <SettingsPanel />
            <ContentArea />

            <section className="edge-case" style={{ marginTop: '20px' }}>
              <h3>⚠️ Edge Cases, Common Mistakes & Best Practices</h3>

              <div style={{ background: '#f8d7da', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
                <h4>1. Performance - Memoize Context Value</h4>
                <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ BAD - Creates new object every render
function Provider({ children }) {
  const [state, setState] = useState(0);
  return (
    <Context.Provider value={{ state, setState }}>
      {children}
    </Context.Provider>
  );
  // All consumers re-render even if state didn't change!
}

// ✅ GOOD - Memoize value
function Provider({ children }) {
  const [state, setState] = useState(0);
  const value = useMemo(() => ({ state, setState }), [state]);
  return (
    <Context.Provider value={value}>
      {children}
    </Context.Provider>
  );
  // Consumers only re-render when state actually changes
}`}
                </code>
              </div>

              <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
                <h4>2. Default Value Only Without Provider</h4>
                <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// Common misconception about default value
const ThemeContext = createContext('light');

// ❌ Default is NOT fallback when value is undefined
<ThemeContext.Provider value={undefined}>
  <Child />  {/* value is undefined, not 'light' */}
</ThemeContext.Provider>

// ✅ Default is used when NO Provider exists
<Child />  {/* value is 'light' from createContext */}

// ✅ Proper fallback pattern
<ThemeContext.Provider value={theme || 'light'}>
  <Child />
</ThemeContext.Provider>`}
                </code>
              </div>

              <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
                <h4>3. Custom Hook with Error Checking</h4>
                <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ✅ BEST PRACTICE - Custom hook with validation
function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error(
      'useTheme must be used within ThemeProvider'
    );
  }
  return context;
}

// Usage
function Component() {
  const theme = useTheme();  // Clear error if provider missing
  return <div>{theme}</div>;
}

// vs direct useContext (harder to debug)
function Component() {
  const theme = useContext(ThemeContext);  // undefined if no provider
  return <div>{theme}</div>;  // May cause runtime errors
}`}
                </code>
              </div>

              <div style={{ background: '#d4edda', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
                <h4>4. Splitting Contexts for Performance</h4>
                <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ BAD - Single context causes all consumers to re-render
const AppContext = createContext({
  user: {},
  theme: 'light',
  settings: {},
  // ... many values
});

// ✅ GOOD - Split by change frequency and usage
const UserContext = createContext(null);
const ThemeContext = createContext('light');
const SettingsContext = createContext({});

// Now components only re-render for contexts they use
function UserProfile() {
  const user = useContext(UserContext);  // Only re-renders on user change
  return <div>{user.name}</div>;
}

function ThemedButton() {
  const theme = useContext(ThemeContext);  // Only re-renders on theme change
  return <button className={theme}>Click</button>;
}`}
                </code>
              </div>

              <div style={{ background: '#ffe6f0', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
                <h4>5. Context is NOT State Management</h4>
                <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// Context passes values down the tree
// State management handles state updates

// ✅ Context + useState
function Provider({ children }) {
  const [state, setState] = useState(0);
  return (
    <Context.Provider value={{ state, setState }}>
      {children}
    </Context.Provider>
  );
}

// ✅ Context + useReducer (for complex state)
function Provider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <Context.Provider value={{ state, dispatch }}>
      {children}
    </Context.Provider>
  );
}

// ❌ Don't confuse with global state libs
// For complex state management, consider:
// - Redux, Zustand, Jotai, Recoil
// - Context is for dependency injection, not state management`}
                </code>
              </div>

              <div style={{ background: '#f0e6ff', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
                <h4>6. Nested Providers Pattern</h4>
                <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ Nested provider hell
<ThemeProvider>
  <UserProvider>
    <SettingsProvider>
      <NotificationProvider>
        <App />
      </NotificationProvider>
    </SettingsProvider>
  </UserProvider>
</ThemeProvider>

// ✅ Compose providers
function AppProviders({ children }) {
  return (
    <ThemeProvider>
      <UserProvider>
        <SettingsProvider>
          <NotificationProvider>
            {children}
          </NotificationProvider>
        </SettingsProvider>
      </UserProvider>
    </ThemeProvider>
  );
}

// Usage
<AppProviders>
  <App />
</AppProviders>`}
                </code>
              </div>

              <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
                <h4>7. Testing with Context</h4>
                <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ✅ Wrap test components with provider
import { render } from '@testing-library/react';

function renderWithContext(ui, { value, ...options } = {}) {
  return render(
    <MyContext.Provider value={value}>
      {ui}
    </MyContext.Provider>,
    options
  );
}

test('component uses context', () => {
  const { getByText } = renderWithContext(
    <MyComponent />,
    { value: { user: 'John' } }
  );
  expect(getByText('John')).toBeInTheDocument();
});`}
                </code>
              </div>

              <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
                <h4>8. Best Practices Summary</h4>
                <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
                  <li>✅ Memoize context value to prevent unnecessary re-renders</li>
                  <li>✅ Create custom hooks for each context (with error checking)</li>
                  <li>✅ Split contexts by change frequency</li>
                  <li>✅ Use context for dependency injection, not state management</li>
                  <li>✅ Keep context values as simple as possible</li>
                  <li>✅ Compose multiple providers in a wrapper component</li>
                  <li>❌ Don't use context for frequently changing values</li>
                  <li>❌ Don't use single context for everything</li>
                  <li>❌ Don't assume default value works with Provider</li>
                </ul>
              </div>
            </section>
          </div>
        </SettingsProvider>
      </UserProvider>
    </ThemeProvider>
  );
}
