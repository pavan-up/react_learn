/**
 * OVERVIEW OF REACT
 * =================
 * React is a JavaScript library for building user interfaces
 * 
 * KEY CONCEPTS:
 * - Component-based architecture
 * - Declarative (you describe WHAT you want, not HOW to do it)
 * - Uses Virtual DOM for efficient updates
 * - Unidirectional data flow
 * 
 * UNKNOWN BEHAVIORS & EDGE CASES:
 * 1. React components MUST start with a capital letter (PascalCase)
 *    - lowercase will be treated as HTML tags
 * 2. React elements are immutable - once created, you can't change them
 * 3. React.StrictMode causes double-rendering in development (intentional)
 */

// ✅ CORRECT - Component starts with capital letter
function WelcomeMessage() {
  return <h2>Welcome to React Learning!</h2>;
}

// ❌ WRONG - This would be treated as an HTML tag, not a component
// function welcomeMessage() {
//   return <h2>This won't work as expected</h2>;
// }

export default function Overview() {
  // Edge case: You can store JSX in variables
  const reactDescription = (
    <div>
      <h3>What is React?</h3>
      <ul>
        <li>A JavaScript library for building user interfaces</li>
        <li>Created and maintained by Meta (Facebook)</li>
        <li>Component-based architecture</li>
        <li>Virtual DOM for performance</li>
      </ul>
    </div>
  );

  // Edge case: Functions can return JSX
  function getReactFeatures() {
    return (
      <ul>
        <li>Declarative</li>
        <li>Component-Based</li>
        <li>Learn Once, Write Anywhere</li>
      </ul>
    );
  }

  return (
    <div className="example-container">
      <h1>01 - React Overview</h1>
      
      <WelcomeMessage />
      
      <section>
        {reactDescription}
      </section>

      <section>
        <h3>Key Features</h3>
        {getReactFeatures()}
      </section>

      <section className="info-box">
        <h3>🔍 React Scan Active</h3>
        <p>
          Look for the React Scan overlay on your screen! 
          It will highlight components that re-render.
        </p>
        <p>
          <strong>TIP:</strong> Components with unnecessary re-renders 
          will be highlighted, helping you optimize performance.
        </p>
      </section>

      <section className="edge-case">
        <h3>⚠️ Edge Cases & Unknown Behaviors</h3>
        <ol>
          <li>
            <strong>Component Naming:</strong> Must use PascalCase (UpperCamelCase).
            lowercase component names are treated as HTML tags.
          </li>
          <li>
            <strong>JSX Returns:</strong> Must return a single root element.
            Use fragments (&lt;&gt;...&lt;/&gt;) if you don't want extra DOM nodes.
          </li>
          <li>
            <strong>Expressions Only:</strong> JSX only accepts expressions, 
            not statements (no if/for inside JSX, use ternary/map instead).
          </li>
        </ol>
      </section>
    </div>
  );
}
