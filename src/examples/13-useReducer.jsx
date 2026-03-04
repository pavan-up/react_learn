/**
 * useReducer HOOK
 * ===============
 * Alternative to useState for complex state logic
 * 
 * SYNTAX: const [state, dispatch] = useReducer(reducer, initialState, init?)
 * 
 * KEY CONCEPTS:
 * 1. Inspired by Redux pattern
 * 2. Reducer function: (state, action) => newState
 * 3. dispatch function triggers state updates via actions
 * 4. Actions are objects with 'type' (and optional payload)
 * 5. All state logic centralized in reducer
 * 
 * WHEN TO USE:
 * ✅ Complex state logic with multiple sub-values
 * ✅ Next state depends on previous state
 * ✅ Related state updates that should happen together
 * ✅ State transitions that follow specific rules
 * ✅ Testing complex state logic (reducers are pure functions)
 * ✅ When useState gets too messy
 * 
 * WHEN NOT TO USE:
 * ❌ Simple, independent state values (use useState)
 * ❌ Single value toggles (use useState)
 * ❌ When you need global state (use Context + useReducer or state lib)
 * 
 * useReducer vs useState:
 * - useState: Simple, independent values
 * - useReducer: Complex state, related updates, centralized logic
 * 
 * EDGE CASES & GOTCHAS:
 * 1. Reducer must be pure (no side effects!)
 * 2. Always return new state object (don't mutate)
 * 3. dispatch is stable (won't change between renders)
 * 4. Lazy initialization with third argument
 * 5. Action types are usually constants
 * 6. Combine with Context for global state
 */

import { useReducer, useState } from 'react';

// Counter Example - Simple
const counterInitialState = { count: 0 };

function counterReducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return counterInitialState;
    case 'set':
      return { count: action.payload };
    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}

// Todo List Example - Complex State
const todoInitialState = {
  todos: [],
  filter: 'all', // 'all', 'active', 'completed'
  nextId: 1
};

// Action type constants
const ADD_TODO = 'ADD_TODO';
const TOGGLE_TODO = 'TOGGLE_TODO';
const DELETE_TODO = 'DELETE_TODO';
const SET_FILTER = 'SET_FILTER';
const CLEAR_COMPLETED = 'CLEAR_COMPLETED';

function todoReducer(state, action) {
  switch (action.type) {
    case ADD_TODO:
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: state.nextId,
            text: action.payload,
            completed: false
          }
        ],
        nextId: state.nextId + 1
      };
    
    case TOGGLE_TODO:
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      };
    
    case DELETE_TODO:
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload)
      };
    
    case SET_FILTER:
      return {
        ...state,
        filter: action.payload
      };
    
    case CLEAR_COMPLETED:
      return {
        ...state,
        todos: state.todos.filter(todo => !todo.completed)
      };
    
    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}

// Form Example - Multiple Related Fields
function formReducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD':
      return {
        ...state,
        [action.field]: action.value
      };
    
    case 'SET_ERROR':
      return {
        ...state,
        errors: {
          ...state.errors,
          [action.field]: action.error
        }
      };
    
    case 'RESET_FORM':
      return action.payload;
    
    default:
      return state;
  }
}

function CounterExample() {
  const [state, dispatch] = useReducer(counterReducer, counterInitialState);

  return (
    <section style={{ padding: '15px', background: '#f5f5f5', borderRadius: '8px' }}>
      <h2>Simple Counter with useReducer</h2>
      
      <p style={{ fontSize: '32px', textAlign: 'center' }}>
        {state.count}
      </p>

      <div style={{ textAlign: 'center' }}>
        <button onClick={() => dispatch({ type: 'decrement' })}>
          -
        </button>
        <button onClick={() => dispatch({ type: 'increment' })} style={{ margin: '0 10px' }}>
          +
        </button>
        <button onClick={() => dispatch({ type: 'reset' })}>
          Reset
        </button>
        <button onClick={() => dispatch({ type: 'set', payload: 10 })} style={{ marginLeft: '10px' }}>
          Set to 10
        </button>
      </div>

      <code style={{ display: 'block', background: '#fff', padding: '10px', marginTop: '15px', fontSize: '12px' }}>
{`dispatch({ type: 'increment' })
dispatch({ type: 'set', payload: 10 })`}
      </code>
    </section>
  );
}

function TodoExample() {
  const [state, dispatch] = useReducer(todoReducer, todoInitialState);
  const [inputValue, setInputValue] = useState('');

  const handleAddTodo = () => {
    if (inputValue.trim()) {
      dispatch({ type: ADD_TODO, payload: inputValue });
      setInputValue('');
    }
  };

  const filteredTodos = state.todos.filter(todo => {
    if (state.filter === 'active') return !todo.completed;
    if (state.filter === 'completed') return todo.completed;
    return true;
  });

  const activeCount = state.todos.filter(t => !t.completed).length;
  const completedCount = state.todos.filter(t => t.completed).length;

  return (
    <section style={{ padding: '15px', background: '#e3f2fd', borderRadius: '8px', marginTop: '20px' }}>
      <h2>Todo List with useReducer</h2>

      <div style={{ marginBottom: '15px' }}>
        <input 
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAddTodo()}
          placeholder="Add a todo..."
          style={{ padding: '8px', width: '300px', marginRight: '10px' }}
        />
        <button onClick={handleAddTodo}>Add Todo</button>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <button 
          onClick={() => dispatch({ type: SET_FILTER, payload: 'all' })}
          style={{ fontWeight: state.filter === 'all' ? 'bold' : 'normal', marginRight: '5px' }}
        >
          All ({state.todos.length})
        </button>
        <button 
          onClick={() => dispatch({ type: SET_FILTER, payload: 'active' })}
          style={{ fontWeight: state.filter === 'active' ? 'bold' : 'normal', marginRight: '5px' }}
        >
          Active ({activeCount})
        </button>
        <button 
          onClick={() => dispatch({ type: SET_FILTER, payload: 'completed' })}
          style={{ fontWeight: state.filter === 'completed' ? 'bold' : 'normal', marginRight: '5px' }}
        >
          Completed ({completedCount})
        </button>
        {completedCount > 0 && (
          <button 
            onClick={() => dispatch({ type: CLEAR_COMPLETED })}
            style={{ marginLeft: '10px', background: '#f44336', color: 'white' }}
          >
            Clear Completed
          </button>
        )}
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {filteredTodos.map(todo => (
          <li 
            key={todo.id}
            style={{
              padding: '10px',
              background: '#fff',
              marginBottom: '5px',
              borderRadius: '5px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <label style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
              <input 
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch({ type: TOGGLE_TODO, payload: todo.id })}
                style={{ marginRight: '10px' }}
              />
              <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
                {todo.text}
              </span>
            </label>
            <button 
              onClick={() => dispatch({ type: DELETE_TODO, payload: todo.id })}
              style={{ background: '#f44336', color: 'white', padding: '5px 10px' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {filteredTodos.length === 0 && (
        <p style={{ textAlign: 'center', color: '#666', padding: '20px' }}>
          No todos {state.filter !== 'all' ? `(${state.filter})` : ''}
        </p>
      )}
    </section>
  );
}

function FormExample() {
  const [formState, dispatch] = useReducer(formReducer, {
    username: '',
    email: '',
    password: '',
    errors: {}
  });

  const handleChange = (field, value) => {
    dispatch({ type: 'SET_FIELD', field, value });
    
    // Clear error when user types
    if (formState.errors[field]) {
      dispatch({ type: 'SET_ERROR', field, error: null });
    }
  };

  const validate = () => {
    let isValid = true;

    if (!formState.username) {
      dispatch({ type: 'SET_ERROR', field: 'username', error: 'Username is required' });
      isValid = false;
    }

    if (!formState.email.includes('@')) {
      dispatch({ type: 'SET_ERROR', field: 'email', error: 'Invalid email' });
      isValid = false;
    }

    if (formState.password.length < 6) {
      dispatch({ type: 'SET_ERROR', field: 'password', error: 'Password must be 6+ characters' });
      isValid = false;
    }

    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      alert(`Form submitted!\nUsername: ${formState.username}\nEmail: ${formState.email}`);
      dispatch({ type: 'RESET_FORM', payload: { username: '', email: '', password: '', errors: {} } });
    }
  };

  return (
    <section style={{ padding: '15px', background: '#f3e5f5', borderRadius: '8px', marginTop: '20px' }}>
      <h2>Form Validation with useReducer</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <input 
            type="text"
            placeholder="Username"
            value={formState.username}
            onChange={(e) => handleChange('username', e.target.value)}
            style={{ 
              padding: '8px', 
              width: '300px',
              borderColor: formState.errors.username ? 'red' : '#ccc'
            }}
          />
          {formState.errors.username && (
            <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>
              {formState.errors.username}
            </div>
          )}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <input 
            type="email"
            placeholder="Email"
            value={formState.email}
            onChange={(e) => handleChange('email', e.target.value)}
            style={{ 
              padding: '8px', 
              width: '300px',
              borderColor: formState.errors.email ? 'red' : '#ccc'
            }}
          />
          {formState.errors.email && (
            <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>
              {formState.errors.email}
            </div>
          )}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <input 
            type="password"
            placeholder="Password"
            value={formState.password}
            onChange={(e) => handleChange('password', e.target.value)}
            style={{ 
              padding: '8px', 
              width: '300px',
              borderColor: formState.errors.password ? 'red' : '#ccc'
            }}
          />
          {formState.errors.password && (
            <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>
              {formState.errors.password}
            </div>
          )}
        </div>

        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

export default function UseReducerExample() {
  return (
    <div className="example-container">
      <h1>13 - useReducer Hook</h1>

      <p style={{ marginBottom: '20px' }}>
        useReducer is perfect for complex state logic. It centralizes state updates
        and makes testing easier since reducers are pure functions.
      </p>

      <CounterExample />
      <TodoExample />
      <FormExample />

      <section className="edge-case" style={{ marginTop: '20px' }}>
        <h3>⚠️ Edge Cases, Common Mistakes & Best Practices</h3>

        <div style={{ background: '#f8d7da', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>1. Reducer Must Be Pure</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Mutating state
function reducer(state, action) {
  state.count++;  // MUTATION!
  return state;
}

// ❌ WRONG - Side effects in reducer
function reducer(state, action) {
  localStorage.setItem('data', state);  // SIDE EFFECT!
  return { ...state, count: state.count + 1 };
}

// ✅ CORRECT - Pure function
function reducer(state, action) {
  return { ...state, count: state.count + 1 };
}

// ✅ Do side effects in useEffect
useEffect(() => {
  localStorage.setItem('data', JSON.stringify(state));
}, [state]);`}
          </code>
        </div>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>2. Always Return New State Object</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ WRONG - Mutating arrays/objects
function reducer(state, action) {
  state.todos.push(action.payload);  // Mutation!
  return state;
}

// ✅ CORRECT - Create new array/object
function reducer(state, action) {
  return {
    ...state,
    todos: [...state.todos, action.payload]
  };
}

// For nested updates:
function reducer(state, action) {
  return {
    ...state,
    user: {
      ...state.user,
      address: {
        ...state.user.address,
        city: action.payload
      }
    }
  };
}

// Or use immer library for easier updates:
import { produce } from 'immer';

const reducer = produce((draft, action) => {
  draft.user.address.city = action.payload;
  // Immer handles immutability!
});`}
          </code>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>3. Action Type Constants</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ❌ String literals - typos cause bugs
dispatch({ type: 'INCREEMNT' });  // Typo! No error, state doesn't update

// ✅ Constants - typo causes error
const INCREMENT = 'INCREMENT';
dispatch({ type: INCREMENT });  // IDE autocomplete + type checking

// ✅ Even better - TypeScript enums
enum ActionType {
  INCREMENT = 'INCREMENT',
  DECREMENT = 'DECREMENT'
}

dispatch({ type: ActionType.INCREMENT });`}
          </code>
        </div>

        <div style={{ background: '#d4edda', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>4. Lazy Initialization</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// For expensive initial state
function init(initialCount) {
  return {
    count: initialCount,
    history: [initialCount]
  };
}

// ❌ Runs expensive function every render
const [state, dispatch] = useReducer(
  reducer,
  expensiveInit()  // Runs every render!
);

// ✅ Lazy init - runs only once
const [state, dispatch] = useReducer(
  reducer,
  0,
  init  // Third argument: init function
);`}
          </code>
        </div>

        <div style={{ background: '#ffe6f0', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>5. Combining with Context for Global State</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ✅ Pattern: useReducer + Context for global state
const StateContext = createContext();
const DispatchContext = createContext();

function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  
  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </StateContext.Provider>
  );
}

// Custom hooks
function useAppState() {
  return useContext(StateContext);
}

function useAppDispatch() {
  return useContext(DispatchContext);
}

// Usage in components
function Component() {
  const state = useAppState();
  const dispatch = useAppDispatch();
  
  return (
    <button onClick={() => dispatch({ type: 'INCREMENT' })}>
      {state.count}
    </button>
  );
}`}
          </code>
        </div>

        <div style={{ background: '#f0e6ff', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>6. dispatch Is Stable (Safe for Dependencies)</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// dispatch function never changes
const [state, dispatch] = useReducer(reducer, initial);

// ✅ Safe to omit from dependencies
useEffect(() => {
  dispatch({ type: 'FETCH' });
}, []);  // Don't need dispatch in deps

// ✅ Safe to pass to child components
<Child onUpdate={() => dispatch({ type: 'UPDATE' })} />
// Won't cause re-renders - dispatch is stable

// Compare with setState from useState:
const [state, setState] = useState(0);
useEffect(() => {
  setState(1);
}, []);  // setState is also stable (can omit from deps)`}
          </code>
        </div>

        <div style={{ background: '#fff3cd', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>7. When to Use useReducer vs useState</h4>
          <code style={{ display: 'block', background: '#fff', padding: '10px' }}>
{`// ✅ Use useState for:
// - Simple, independent values
const [name, setName] = useState('');
const [isOpen, setIsOpen] = useState(false);
const [count, setCount] = useState(0);

// ✅ Use useReducer for:
// - Multiple related values
const [state, dispatch] = useReducer(reducer, {
  todos: [],
  filter: 'all',
  selectedId: null
});

// - Complex state transitions
case 'COMPLETE_TODO':
  return {
    ...state,
    todos: state.todos.map(t =>
      t.id === action.id ? { ...t, completed: true } : t
    ),
    completedCount: state.completedCount + 1
  };

// - State depends on previous state (complex logic)
// - Testing complex state logic separately
// - Avoiding prop drilling (combine with Context)`}
          </code>
        </div>

        <div style={{ background: '#d1ecf1', padding: '10px', margin: '10px 0', borderRadius: '5px' }}>
          <h4>8. Best Practices Summary</h4>
          <ul style={{ margin: '10px 0', paddingLeft: '20px' }}>
            <li>✅ Keep reducers pure (no side effects, no mutations)</li>
            <li>✅ Use action type constants to avoid typos</li>
            <li>✅ Return new state objects/arrays (immutable updates)</li>
            <li>✅ Throw error for unknown action types (fail fast)</li>
            <li>✅ Use lazy initialization for expensive initial state</li>
            <li>✅ Combine with Context for lightweight global state</li>
            <li>✅ Split reducers for large state (combineReducers pattern)</li>
            <li>❌ Don't mutate state in reducers</li>
            <li>❌ Don't perform side effects in reducers</li>
            <li>❌ Don't use for simple state (overkill)</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
