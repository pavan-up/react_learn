/**
 * RENDERING LISTS
 * ===============
 * Use JavaScript's map() to transform arrays of data into arrays of components
 * 
 * KEY CONCEPTS:
 * 1. Use .map() to transform data arrays into component arrays
 * 2. Each list item needs a unique "key" prop
 * 3. Keys help React identify which items changed/added/removed
 * 4. Keys should be stable, unique IDs (not array indices!)
 * 
 * EDGE CASES & GOTCHAS:
 * 1. Keys must be unique among siblings (not globally)
 * 2. Don't use array index as key (except for static lists)
 * 3. Keys are not passed as props to components
 * 4. Fragment keys need long syntax: <React.Fragment key={}>
 * 5. Filter + map pattern for conditional lists
 * 6. Nested lists need keys at each level
 */

import { useState } from 'react';

const initialPeople = [
  { id: 1, name: 'Katherine Johnson', profession: 'Mathematician', age: 101 },
  { id: 2, name: 'Marie Curie', profession: 'Physicist', age: 66 },
  { id: 3, name: 'Ada Lovelace', profession: 'Computer Scientist', age: 36 },
  { id: 4, name: 'Grace Hopper', profession: 'Computer Scientist', age: 85 },
];

export default function RenderingLists() {
  const [people, setPeople] = useState(initialPeople);
  const [newName, setNewName] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'cs', 'other'

  const addPerson = () => {
    if (newName.trim()) {
      const newPerson = {
        id: Date.now(), // Simple unique ID
        name: newName,
        profession: 'Unknown',
        age: 0
      };
      setPeople([...people, newPerson]);
      setNewName('');
    }
  };

  const deletePerson = (id) => {
    setPeople(people.filter(person => person.id !== id));
  };

  // Filter the list
  const filteredPeople = people.filter(person => {
    if (filter === 'cs') return person.profession === 'Computer Scientist';
    if (filter === 'other') return person.profession !== 'Computer Scientist';
    return true;
  });

  return (
    <div className="example-container">
      <h1>07 - Rendering Lists</h1>

      <section style={{ padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
        <h2>Basic List Rendering with .map()</h2>
        
        <ul>
          {people.map(person => (
            <li key={person.id}>
              <strong>{person.name}</strong> - {person.profession} (Age: {person.age})
            </li>
          ))}
        </ul>
      </section>

      <section style={{ padding: '15px', background: '#e3f2fd', borderRadius: '8px', marginTop: '20px' }}>
        <h2>List with Components</h2>
        
        {people.map(person => (
          <PersonCard 
            key={person.id}
            person={person}
            onDelete={() => deletePerson(person.id)}
          />
        ))}
      </section>

      <section style={{ padding: '15px', background: '#f3e5f5', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Add New Person</h2>
        <input 
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addPerson()}
          placeholder="Enter name"
          style={{ padding: '5px', marginRight: '10px' }}
        />
        <button onClick={addPerson}>Add</button>
        <p style={{ fontSize: '12px', marginTop: '5px', color: '#666' }}>
          Press Enter or click Add. Watch React Scan to see how keys affect re-renders!
        </p>
      </section>

      <section style={{ padding: '15px', background: '#e8f5e9', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Filtered Lists (filter + map pattern)</h2>
        
        <div style={{ marginBottom: '15px' }}>
          <button 
            onClick={() => setFilter('all')}
            style={{ marginRight: '5px', fontWeight: filter === 'all' ? 'bold' : 'normal' }}
          >
            All ({people.length})
          </button>
          <button 
            onClick={() => setFilter('cs')}
            style={{ marginRight: '5px', fontWeight: filter === 'cs' ? 'bold' : 'normal' }}
          >
            Computer Scientists
          </button>
          <button 
            onClick={() => setFilter('other')}
            style={{ fontWeight: filter === 'other' ? 'bold' : 'normal' }}
          >
            Others
          </button>
        </div>

        <ul>
          {filteredPeople.map(person => (
            <li key={person.id}>{person.name} - {person.profession}</li>
          ))}
        </ul>
      </section>

      <section style={{ padding: '15px', background: '#fff3e0', borderRadius: '8px', marginTop: '20px' }}>
        <h2>Nested Lists</h2>
        <NestedListExample />
      </section>

      <section className="edge-case" style={{ marginTop: '20px' }}>
        <h3>⚠️ Edge Cases & Common Mistakes</h3>

        <div style={{ background: '#f8d7da', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>1. Index as Key (Anti-Pattern)</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ BAD - Index as key (problems with reordering/insertion)
{items.map((item, index) => (
  <div key={index}>{item}</div>
))}

// ✅ GOOD - Unique ID as key
{items.map(item => (
  <div key={item.id}>{item.name}</div>
))}`}
          </code>
          <p><strong>Why index is bad:</strong></p>
          <ul>
            <li>When items reorder, keys change → unnecessary re-renders</li>
            <li>When items are inserted/deleted, keys mismatch → bugs</li>
            <li>Components may keep wrong state</li>
          </ul>
          <p><strong>When index is OK:</strong> Static lists that never change</p>
        </div>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>2. Keys Must Be Unique Among Siblings</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ✅ GOOD - Same key in different lists is fine
<ul>
  {list1.map(item => <li key={item.id}>{item.name}</li>)}
</ul>
<ul>
  {list2.map(item => <li key={item.id}>{item.name}</li>)}
</ul>

// ❌ BAD - Duplicate keys in same list
{items.map(item => <div key="same-key">{item}</div>)}`}
          </code>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>3. Keys Are Not Props</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// Components don't receive 'key' as a prop
function Item({ key, name }) {  // ❌ key is undefined!
  return <div>{key}: {name}</div>;
}

// ✅ Pass ID separately if you need it
function Item({ id, name }) {
  return <div>{id}: {name}</div>;
}

<Item key={item.id} id={item.id} name={item.name} />`}
          </code>
        </div>

        <div style={{ background: '#d4edda', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>4. Fragments Need Long Syntax for Keys</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ Can't use short syntax with key
{items.map(item => (
  <> {/* Error: Fragments don't support key */}
    <dt>{item.term}</dt>
    <dd>{item.description}</dd>
  </>
))}

// ✅ Use React.Fragment
{items.map(item => (
  <React.Fragment key={item.id}>
    <dt>{item.term}</dt>
    <dd>{item.description}</dd>
  </React.Fragment>
))}`}
          </code>
        </div>

        <div style={{ background: '#ffe6f0', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>5. Generating Keys from Data</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// If no ID exists, combine multiple fields
key={item.name + '-' + item.timestamp}
key={\`\${item.category}-\${item.index}\`}

// Or use crypto/uuid library for new items
import { v4 as uuidv4 } from 'uuid';
const newItem = { id: uuidv4(), ...data };`}
          </code>
        </div>

        <div style={{ background: '#f0e6ff', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>6. map() Returns a New Array</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// map() doesn't mutate the original array
const numbers = [1, 2, 3];
const doubled = numbers.map(n => n * 2);
// numbers is still [1, 2, 3]
// doubled is [2, 4, 6]

// ❌ Don't use forEach (returns undefined)
{items.forEach(item => <div>{item}</div>)}  // Nothing renders!

// ✅ Use map (returns array)
{items.map(item => <div key={item.id}>{item}</div>)}`}
          </code>
        </div>
      </section>
    </div>
  );
}

// Separate component to demonstrate key usage
function PersonCard({ person, onDelete }) {
  return (
    <div style={{ 
      border: '2px solid #ddd', 
      padding: '10px', 
      margin: '10px 0',
      borderRadius: '8px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div>
        <h4 style={{ margin: '0 0 5px 0' }}>{person.name}</h4>
        <p style={{ margin: 0, fontSize: '14px', color: '#666' }}>
          {person.profession} • Age: {person.age}
        </p>
      </div>
      <button 
        onClick={onDelete}
        style={{ 
          background: '#f44336', 
          color: 'white', 
          border: 'none', 
          padding: '5px 15px',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Delete
      </button>
    </div>
  );
}

// Nested list example
function NestedListExample() {
  const categories = [
    {
      id: 'cat-1',
      name: 'Fruits',
      items: [
        { id: 'fruit-1', name: 'Apple' },
        { id: 'fruit-2', name: 'Banana' },
        { id: 'fruit-3', name: 'Orange' }
      ]
    },
    {
      id: 'cat-2',
      name: 'Vegetables',
      items: [
        { id: 'veg-1', name: 'Carrot' },
        { id: 'veg-2', name: 'Broccoli' }
      ]
    }
  ];

  return (
    <div>
      {categories.map(category => (
        <div key={category.id} style={{ marginBottom: '15px' }}>
          <h4>{category.name}</h4>
          <ul>
            {category.items.map(item => (
              <li key={item.id}>{item.name}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
