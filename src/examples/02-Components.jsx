/**
 * CREATING AND NESTING COMPONENTS
 * ================================
 * Components are the building blocks of React apps
 * They can be nested, reused, and composed together
 * 
 * TYPES OF COMPONENTS:
 * 1. Function Components (Modern, recommended)
 * 2. Class Components (Legacy, still supported)
 * 
 * EDGE CASES & UNKNOWN BEHAVIORS:
 * 1. Components can't modify their own props (props are read-only)
 * 2. Nesting components inside other component definitions causes performance issues
 * 3. Default exports vs named exports affect how you import
 * 4. React.memo() can prevent unnecessary re-renders but has its own gotchas
 */

import { useState } from 'react';

// ✅ CORRECT - Component defined at module level
function Avatar({ person, size = 100 }) {
  return (
    <img
      className="avatar"
      src={person.imageUrl}
      alt={person.name}
      width={size}
      height={size}
      style={{ borderRadius: '50%', objectFit: 'cover' }}
    />
  );
}

// Component with default props (edge case: undefined vs null)
function Card({ title, children, color = 'lightblue' }) {
  return (
    <div style={{ 
      border: '2px solid #ccc', 
      padding: '15px', 
      margin: '10px 0',
      backgroundColor: color,
      borderRadius: '8px'
    }}>
      {title && <h3>{title}</h3>}
      {children}
    </div>
  );
}

// Nested component example
function Profile({ person }) {
  return (
    <Card title={person.name} color="#f0f0f0">
      <Avatar person={person} size={80} />
      <p><strong>Profession:</strong> {person.profession}</p>
      <p><strong>Awards:</strong> {person.awards}</p>
    </Card>
  );
}

// Component that demonstrates composition
function ProfileGallery({ people }) {
  return (
    <div>
      <h3>Profile Gallery</h3>
      {people.map((person, index) => (
        <Profile key={index} person={person} />
      ))}
    </div>
  );
}

export default function Components() {

  // Sample data
  const scientists = [
    {
      name: 'Katherine Johnson',
      profession: 'Mathematician',
      awards: 'Presidential Medal of Freedom',
      imageUrl: 'https://i.pravatar.cc/150?img=1'
    },
    {
      name: 'Marie Curie',
      profession: 'Physicist and Chemist',
      awards: 'Nobel Prize in Physics, Nobel Prize in Chemistry',
      imageUrl: 'https://i.pravatar.cc/150?img=5'
    }
  ];

  // State for demonstrating component nesting anti-pattern
  const [showWarning, setShowWarning] = useState(false);

  // ❌ ANTI-PATTERN - Don't define components inside other components
  // This causes the entire component to remount on every render
  // Uncomment below to see React Scan highlight the performance issue
  /*
  */
  function BadNestedComponent() {
    console.log("Remounted");
    return <p>I will remount on every render! Check React Scan!</p>;
  }

  return (
    <div className="example-container">
      <h1>02 - Creating and Nesting Components</h1>

      <section>
        <h2>Basic Component</h2>
        <Avatar 
          person={{
            name: 'Alan Turing',
            imageUrl: 'https://i.pravatar.cc/150?img=12'
          }} 
        />
      </section>

      <section>
        <h2>Component with Props</h2>
        <Card title="Simple Card" color="#ffe6e6">
          <p>This is a reusable card component!</p>
        </Card>
        
        <Card color="#e6f3ff">
          <p>Cards can work without titles too!</p>
        </Card>
      </section>

      <section>
        <h2>Nested Components</h2>
        <ProfileGallery people={scientists} />
      </section>

      <section className="edge-case">
        <h3>⚠️ Edge Cases & Unknown Behaviors</h3>
        
        <Card title="1. Props are Read-Only" color="#fff3cd">
          <p>Components must act like pure functions with respect to their props.</p>
          <code style={{ display: 'block', background: '#f5f5f5', padding: '10px' }}>
            {`// ❌ Never do this:\nfunction Component(props) {\n  props.value = 10; // ERROR!\n}`}
          </code>
        </Card>

        <Card title="2. Component Nesting Anti-Pattern" color="#f8d7da">
          <p><strong>Never define components inside other components!</strong></p>
          <p>Why? Each render creates a NEW component definition, causing:</p>
          <ul>
            <li>Complete unmount/remount (losing state)</li>
            <li>Performance degradation</li>
            <li>React Scan will highlight these!</li>
          </ul>
          <button onClick={() => setShowWarning(!showWarning)}>
            {showWarning ? 'Hide' : 'Show'} Example
            {showWarning && <BadNestedComponent />}
          </button>
          {showWarning && (
            <div style={{ marginTop: '10px', padding: '10px', background: '#fee' }}>
              <p>Watch React Scan when you toggle this!</p>
            </div>
          )}
        </Card>

        <Card title="3. Default Props" color="#d1ecf1">
          <p>You can use default parameters in function components:</p>
          <code style={{ display: 'block', background: '#f5f5f5', padding: '10px' }}>
            {`function Component({ name = 'Guest', age = 18 }) {`}
          </code>
          <p><strong>Edge case:</strong> undefined uses default, but null doesn't!</p>
        </Card>

        <Card title="4. Children Prop" color="#d4edda">
          <p>The special 'children' prop contains everything between component tags.</p>
          <p>It can be: string, number, JSX elements, array of elements, or even functions!</p>
        </Card>
      </section>
    </div>
  );
}
