import { useState } from 'react';
import './App.css';

// Import all examples
import Overview from './examples/01-Overview';
import Components from './examples/02-Components';
import JSXExample from './examples/03-JSX';
import Styles from './examples/04-Styles';
import DisplayingData from './examples/05-DisplayingData';
import ConditionalRendering from './examples/06-ConditionalRendering';
import RenderingLists from './examples/07-RenderingLists';
import RespondingToEvents from './examples/08-Events';
import UpdatingScreen from './examples/09-State';
import Hooks from './examples/10-Hooks';
import SharingData from './examples/11-SharingData';
import HooksGuide from './examples/12-HooksGuide';
import CommonMistakes from './examples/13-CommonMistakes';
import UseStateExample from './examples/09-useState';
import UseEffectExample from './examples/10-useEffect';
import UseRefExample from './examples/11-useRef';
import UseContextExample from './examples/12-useContext';
import UseReducerExample from './examples/13-useReducer';
import UseMemoCallbackExample from './examples/14-useMemo-useCallback';
import CustomHooksExample from './examples/15-CustomHooks';

const examples = [
  { id: '01', name: 'Overview', component: Overview },
  { id: '02', name: 'Creating & Nesting Components', component: Components },
  { id: '03', name: 'Writing Markup with JSX', component: JSXExample },
  { id: '04', name: 'Adding Styles', component: Styles },
  { id: '05', name: 'Displaying Data', component: DisplayingData },
  { id: '06', name: 'Conditional Rendering', component: ConditionalRendering },
  { id: '07', name: 'Rendering Lists', component: RenderingLists },
  { id: '08', name: 'Responding to Events', component: RespondingToEvents },
  { id: '09', name: 'Updating the Screen', component: UpdatingScreen },
  { id: '10', name: 'Using Hooks', component: Hooks },
  { id: '11', name: 'Sharing Data Between Components', component: SharingData },
  { id: '12', name: '📚 Comprehensive Hooks Guide', component: HooksGuide },
  { id: '13', name: '⚠️ Common Mistakes & Anti-Patterns', component: CommonMistakes },
  { id: '14', name: '🎯 useState Hook', component: UseStateExample },
  { id: '15', name: '⚡ useEffect Hook', component: UseEffectExample },
  { id: '16', name: '🔗 useRef Hook', component: UseRefExample },
  { id: '17', name: '🌐 useContext Hook', component: UseContextExample },
  { id: '18', name: '🔄 useReducer Hook', component: UseReducerExample },
  { id: '19', name: '⚡ useMemo & useCallback', component: UseMemoCallbackExample },
  { id: '20', name: '🔧 Custom Hooks', component: CustomHooksExample },
];

function App() {
  const [currentExample, setCurrentExample] = useState('01');

  const CurrentComponent = examples.find(ex => ex.id === currentExample)?.component || Overview;

  return (
    <div className="app">
      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1>React Learning</h1>
          <div className="react-scan-indicator">
            <span className="pulse"></span>
            <span>React Scan Active</span>
          </div>
        </div>

        <nav className="nav">
          {examples.map((example) => (
            <button
              key={example.id}
              className={`nav-item ${currentExample === example.id ? 'active' : ''}`}
              onClick={() => setCurrentExample(example.id)}
            >
              <span className="nav-id">{example.id}</span>
              <span className="nav-name">{example.name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>💡 Watch for React Scan highlights</p>
          <p>📊 Hover indicators show re-renders</p>
          <p>🔍 Open DevTools for console logs</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <CurrentComponent />
      </main>
    </div>
  );
}

export default App;
