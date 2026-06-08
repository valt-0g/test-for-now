import React, { useState, useEffect, useContext, useReducer, useCallback, useMemo, useRef, createContext } from 'react';

// ============================================================================
// STYLES - Import or paste into your CSS file
// ============================================================================
const styles = `
.hooks-teacher-container {
  max-width: 1000px;
  margin: 0 auto;
  background: white;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.hooks-teacher-header {
  text-align: center;
  margin-bottom: 40px;
}

.hooks-teacher-header h1 {
  font-size: 2.5em;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 10px;
  color: #333;
}

.hooks-subtitle {
  font-size: 1.1em;
  color: #666;
}

.hooks-intro-section {
  background: #f8f9fa;
  padding: 30px;
  border-radius: 12px;
  margin-bottom: 40px;
  border-left: 4px solid #667eea;
}

.hooks-intro-section h2 {
  color: #333;
  margin-bottom: 20px;
}

.hooks-intro-content p {
  font-size: 1.05em;
  line-height: 1.6;
  color: #555;
  margin-bottom: 20px;
}

.hooks-key-points {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.hooks-point {
  background: white;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #ddd;
  line-height: 1.5;
  font-size: 0.95em;
}

.hooks-examples-section {
  margin-bottom: 40px;
}

.hooks-examples-section h2 {
  color: #333;
  margin-bottom: 25px;
  font-size: 1.8em;
}

.hooks-example-container {
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  margin-bottom: 20px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.hooks-example-container:hover {
  border-color: #667eea;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.1);
}

.hooks-example-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: linear-gradient(135deg, #f5f7fa 0%, #f0f0f0 100%);
  cursor: pointer;
  transition: background 0.3s ease;
}

.hooks-example-container:hover .hooks-example-header {
  background: linear-gradient(135deg, #ede7f6 0%, #e8eaf6 100%);
}

.hooks-example-header h3 {
  color: #333;
  margin-bottom: 8px;
  font-size: 1.2em;
}

.hooks-example-description {
  color: #666;
  font-size: 0.95em;
  margin: 0;
}

.hooks-toggle-icon {
  font-size: 1.2em;
  color: #667eea;
  transition: transform 0.3s ease;
}

.hooks-toggle-icon.open {
  transform: rotate(180deg);
}

.hooks-example-content {
  padding: 30px;
  background: white;
  border-top: 2px solid #e0e0e0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
}

@media (max-width: 768px) {
  .hooks-example-content {
    grid-template-columns: 1fr;
  }
}

.hooks-code-section h4,
.hooks-demo-section h4 {
  color: #333;
  margin-bottom: 12px;
  font-size: 0.95em;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.hooks-code-block {
  background: #1e1e1e;
  color: #d4d4d4;
  padding: 15px;
  border-radius: 8px;
  overflow-x: auto;
  font-family: 'Courier New', monospace;
  font-size: 0.85em;
  line-height: 1.5;
  max-height: 300px;
  overflow-y: auto;
}

.hooks-demo-box {
  border: 2px dashed #ddd;
  padding: 20px;
  border-radius: 8px;
  background: #fafafa;
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.hooks-example-card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #eee;
}

.hooks-btn {
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9em;
  font-weight: 500;
  transition: all 0.3s ease;
  display: inline-block;
  margin: 5px;
}

.hooks-btn-primary {
  background: #667eea;
  color: white;
}

.hooks-btn-primary:hover {
  background: #5568d3;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.hooks-btn-secondary {
  background: #764ba2;
  color: white;
}

.hooks-btn-secondary:hover {
  background: #653a88;
}

.hooks-btn-success {
  background: #4caf50;
  color: white;
}

.hooks-btn-success:hover {
  background: #45a049;
}

.hooks-btn-danger {
  background: #f44336;
  color: white;
}

.hooks-btn-danger:hover {
  background: #da190b;
}

.hooks-btn-outline {
  background: transparent;
  color: #667eea;
  border: 2px solid #667eea;
}

.hooks-btn-outline:hover {
  background: #667eea;
  color: white;
}

.hooks-counter-display {
  font-size: 3em;
  font-weight: bold;
  color: #667eea;
  text-align: center;
  margin: 20px 0;
}

.hooks-timer-display {
  font-size: 2.5em;
  font-weight: bold;
  color: #764ba2;
  text-align: center;
  margin: 20px 0;
}

.hooks-button-group {
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
}

.hooks-form-group {
  margin-bottom: 15px;
}

.hooks-form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
  color: #333;
}

.hooks-form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 0.9em;
}

.hooks-form-group input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.hooks-success-message {
  margin-top: 15px;
  padding: 12px;
  background: #e8f5e9;
  border: 1px solid #4caf50;
  border-radius: 6px;
  color: #2e7d32;
  font-size: 0.9em;
}

.hooks-info-box {
  background: #ede7f6;
  padding: 15px;
  border-radius: 6px;
  border-left: 3px solid #667eea;
}

.hooks-info-box p {
  margin: 8px 0;
  color: #333;
  font-size: 0.9em;
}

.hooks-info-box code {
  background: white;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: monospace;
  font-size: 0.85em;
}

.hooks-small-text {
  font-size: 0.85em;
  color: #999;
  margin-top: 10px;
}

.hooks-reducer-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

@media (max-width: 600px) {
  .hooks-reducer-layout {
    grid-template-columns: 1fr;
  }
}

.hooks-reducer-history {
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 6px;
  background: #fafafa;
}

.hooks-reducer-history h5 {
  color: #333;
  margin-bottom: 10px;
}

.hooks-reducer-history ul {
  list-style: none;
  font-size: 0.85em;
}

.hooks-reducer-history li {
  padding: 5px 0;
  color: #666;
}

.hooks-user-card {
  background: #f5f7fa;
  padding: 15px;
  border-radius: 6px;
  border-left: 4px solid #667eea;
}

.hooks-user-card h4 {
  color: #333;
  margin-bottom: 8px;
}

.hooks-user-card p {
  color: #666;
  font-size: 0.9em;
}

.hooks-loading {
  text-align: center;
  color: #667eea;
  font-weight: 500;
}

.hooks-memo-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  margin-bottom: 15px;
}

@media (max-width: 600px) {
  .hooks-memo-layout {
    grid-template-columns: 1fr;
  }
}

.hooks-memo-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.hooks-memo-item label {
  font-weight: 500;
  color: #333;
  font-size: 0.9em;
}

.hooks-memo-item input[type="range"] {
  cursor: pointer;
}

.hooks-result-box {
  background: #f0f0f0;
  padding: 15px;
  border-radius: 6px;
  text-align: center;
}

.hooks-result-value {
  font-size: 1.3em;
  font-weight: bold;
  color: #667eea;
}

.hooks-ref-input {
  width: 100%;
  padding: 10px;
  border: 2px solid #ddd;
  border-radius: 6px;
  font-size: 0.9em;
  margin-bottom: 15px;
  transition: all 0.3s ease;
}

.hooks-ref-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.hooks-context-child {
  padding: 20px;
  border-radius: 8px;
  text-align: center;
}

.hooks-context-light {
  background: #fff9c4;
  border: 2px solid #fbc02d;
}

.hooks-context-dark {
  background: #37474f;
  color: white;
  border: 2px solid #263238;
}

.hooks-custom-hook-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

@media (max-width: 600px) {
  .hooks-custom-hook-layout {
    grid-template-columns: 1fr;
  }
}

.hooks-custom-hook-item {
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 6px;
  background: #f9f9f9;
}

.hooks-custom-message {
  margin-top: 12px;
  padding: 10px;
  background: #e8f5e9;
  border-radius: 6px;
  color: #2e7d32;
  font-size: 0.9em;
}

.hooks-custom-panel {
  margin-top: 12px;
  padding: 15px;
  background: #e3f2fd;
  border: 1px solid #1976d2;
  border-radius: 6px;
  color: #0d47a1;
  font-size: 0.9em;
}

.hooks-rules-section {
  background: #fff3cd;
  padding: 30px;
  border-radius: 12px;
  margin-bottom: 30px;
  border-left: 4px solid #ff9800;
}

.hooks-rules-section h2 {
  color: #333;
  margin-bottom: 20px;
}

.hooks-rules-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 15px;
}

.hooks-rule {
  display: flex;
  gap: 15px;
  background: white;
  padding: 15px;
  border-radius: 8px;
}

.hooks-rule-number {
  font-size: 1.5em;
  font-weight: bold;
  color: #ff9800;
  min-width: 40px;
}

.hooks-rule strong {
  color: #333;
  display: block;
  margin-bottom: 5px;
}

.hooks-rule p {
  color: #666;
  font-size: 0.9em;
  margin: 0;
}

.hooks-tips-section {
  background: #f0f7ff;
  padding: 30px;
  border-radius: 12px;
  border-left: 4px solid #2196f3;
}

.hooks-tips-section h2 {
  color: #333;
  margin-bottom: 20px;
}

.hooks-tips-list {
  list-style: none;
}

.hooks-tips-list li {
  padding: 12px 0;
  border-bottom: 1px solid rgba(33, 150, 243, 0.2);
  font-size: 0.95em;
  line-height: 1.6;
  color: #555;
}

.hooks-tips-list li:last-child {
  border-bottom: none;
}

.hooks-tips-list strong {
  color: #2196f3;
}

.hooks-tips-list code {
  background: white;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: monospace;
  font-size: 0.9em;
  border: 1px solid #2196f3;
}
`;

// ============================================================================
// EXAMPLE COMPONENTS
// ============================================================================

function CounterExample() {
  const [count, setCount] = useState(0);

  return (
    <div className="hooks-example-card">
      <div className="hooks-counter-display">{count}</div>
      <div className="hooks-button-group">
        <button onClick={() => setCount(count + 1)} className="hooks-btn hooks-btn-primary">
          Increment
        </button>
        <button onClick={() => setCount(count - 1)} className="hooks-btn hooks-btn-secondary">
          Decrement
        </button>
        <button onClick={() => setCount(0)} className="hooks-btn hooks-btn-outline">
          Reset
        </button>
      </div>
    </div>
  );
}

function FormExample() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2000);
  };

  return (
    <div className="hooks-example-card">
      <form onSubmit={handleSubmit}>
        <div className="hooks-form-group">
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>
        <div className="hooks-form-group">
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </div>
        <button type="submit" className="hooks-btn hooks-btn-primary">
          Submit
        </button>
      </form>
      {submitted && (
        <div className="hooks-success-message">
          ✅ Form submitted! Name: {name}, Email: {email}
        </div>
      )}
    </div>
  );
}

function TimerExample() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div className="hooks-example-card">
      <div className="hooks-timer-display">{seconds}s</div>
      <div className="hooks-button-group">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className={`hooks-btn ${isRunning ? 'hooks-btn-danger' : 'hooks-btn-success'}`}
        >
          {isRunning ? 'Stop' : 'Start'}
        </button>
        <button onClick={() => setSeconds(0)} className="hooks-btn hooks-btn-outline">
          Reset
        </button>
      </div>
    </div>
  );
}

function DataFetchExample() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState(1);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const mockUsers = [
        { id: 1, name: 'Alice Johnson', role: 'Engineer' },
        { id: 2, name: 'Bob Smith', role: 'Designer' },
        { id: 3, name: 'Carol White', role: 'Manager' },
      ];
      setUser(mockUsers[userId - 1]);
      setLoading(false);
    }, 500);
  }, [userId]);

  return (
    <div className="hooks-example-card">
      <div className="hooks-button-group">
        <button onClick={() => setUserId(1)} className="hooks-btn hooks-btn-primary" style={{ padding: '8px 12px' }}>User 1</button>
        <button onClick={() => setUserId(2)} className="hooks-btn hooks-btn-primary" style={{ padding: '8px 12px' }}>User 2</button>
        <button onClick={() => setUserId(3)} className="hooks-btn hooks-btn-primary" style={{ padding: '8px 12px' }}>User 3</button>
      </div>
      {loading ? (
        <div className="hooks-loading">Loading...</div>
      ) : user ? (
        <div className="hooks-user-card">
          <h4>{user.name}</h4>
          <p>👨‍💼 {user.role}</p>
        </div>
      ) : null}
    </div>
  );
}

const initialState = { count: 0, history: [] };

function reducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return {
        count: state.count + 1,
        history: [...state.history, `+1 → ${state.count + 1}`],
      };
    case 'DECREMENT':
      return {
        count: state.count - 1,
        history: [...state.history, `-1 → ${state.count - 1}`],
      };
    case 'RESET':
      return { count: 0, history: [...state.history, 'Reset'] };
    default:
      return state;
  }
}

function ReducerExample() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="hooks-example-card">
      <div className="hooks-reducer-layout">
        <div>
          <div className="hooks-counter-display">{state.count}</div>
          <div className="hooks-button-group">
            <button onClick={() => dispatch({ type: 'INCREMENT' })} className="hooks-btn hooks-btn-primary">
              +
            </button>
            <button onClick={() => dispatch({ type: 'DECREMENT' })} className="hooks-btn hooks-btn-secondary">
              -
            </button>
            <button onClick={() => dispatch({ type: 'RESET' })} className="hooks-btn hooks-btn-outline">
              Reset
            </button>
          </div>
        </div>
        <div className="hooks-reducer-history">
          <h5>History:</h5>
          <ul>
            {state.history.slice(-5).map((entry, i) => (
              <li key={i}>{entry}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function CallbackExample() {
  const [count, setCount] = useState(0);
  const [renderCount, setRenderCount] = useState(0);

  const handleIncrement = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div className="hooks-example-card">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
        <div>
          <h5>✅ With useCallback</h5>
          <p className="hooks-small-text">Function stays the same (optimized)</p>
          <button onClick={handleIncrement} className="hooks-btn hooks-btn-primary">
            Increment
          </button>
        </div>
        <div>
          <h5>❌ Without useCallback</h5>
          <p className="hooks-small-text">Function recreated each render</p>
          <button onClick={() => setCount((prev) => prev + 1)} className="hooks-btn hooks-btn-secondary">
            Increment
          </button>
        </div>
      </div>
      <div className="hooks-info-box">
        <p>Count: <strong>{count}</strong></p>
        <p>Component renders: <strong>{renderCount}</strong></p>
        <button onClick={() => setRenderCount(renderCount + 1)} className="hooks-btn hooks-btn-outline" style={{ padding: '8px 12px', fontSize: '0.85em' }}>
          Force Render
        </button>
      </div>
    </div>
  );
}

function MemoExample() {
  const [count, setCount] = useState(0);
  const [multiplier, setMultiplier] = useState(2);

  const expensiveValue = useMemo(() => {
    let result = count;
    for (let i = 0; i < 100000000; i++) {
      result += Math.random() * 0.0000001;
    }
    return (result * multiplier).toFixed(2);
  }, [count, multiplier]);

  return (
    <div className="hooks-example-card">
      <div className="hooks-memo-layout">
        <div className="hooks-memo-item">
          <label>Count: {count}</label>
          <input
            type="range"
            min="0"
            max="100"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
          />
        </div>
        <div className="hooks-memo-item">
          <label>Multiplier: {multiplier}</label>
          <input
            type="range"
            min="1"
            max="10"
            value={multiplier}
            onChange={(e) => setMultiplier(Number(e.target.value))}
          />
        </div>
      </div>
      <div className="hooks-result-box">
        <p>Result: <span className="hooks-result-value">{expensiveValue}</span></p>
        <p className="hooks-small-text">Value only recalculates when dependencies change</p>
      </div>
    </div>
  );
}

function RefExample() {
  const inputRef = useRef(null);
  const [focused, setFocused] = useState(false);

  const handleFocus = () => {
    inputRef.current.focus();
    setFocused(true);
  };

  const handleClear = () => {
    inputRef.current.value = '';
    inputRef.current.focus();
  };

  return (
    <div className="hooks-example-card">
      <div>
        <input
          ref={inputRef}
          type="text"
          placeholder="Click 'Focus Input' button"
          className="hooks-ref-input"
          onBlur={() => setFocused(false)}
        />
        <div className="hooks-button-group">
          <button onClick={handleFocus} className="hooks-btn hooks-btn-primary">
            Focus Input
          </button>
          <button onClick={handleClear} className="hooks-btn hooks-btn-secondary">
            Clear
          </button>
        </div>
      </div>
      <div className="hooks-info-box" style={{ marginTop: '15px' }}>
        <p>Current value: <code>{inputRef.current?.value || 'empty'}</code></p>
      </div>
    </div>
  );
}

const ThemeContext = createContext();

function ContextChild() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <div className={`hooks-context-child hooks-context-${theme}`}>
      <p>Current Theme: <strong>{theme.toUpperCase()}</strong></p>
      <button onClick={toggleTheme} className={`hooks-btn hooks-btn-${theme === 'light' ? 'dark' : 'light'}`}>
        Toggle Theme
      </button>
    </div>
  );
}

function ContextExample() {
  const [theme, setTheme] = useState('light');
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="hooks-example-card">
        <ContextChild />
        <p className="hooks-small-text" style={{ marginTop: '15px' }}>
          Data passed through context without prop drilling
        </p>
      </div>
    </ThemeContext.Provider>
  );
}

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = useCallback(() => setValue((v) => !v), []);
  return [value, toggle];
}

function CustomHookExample() {
  const [isVisible, toggleVisibility] = useToggle(true);
  const [isOpen, toggleOpen] = useToggle(false);

  return (
    <div className="hooks-example-card">
      <div className="hooks-custom-hook-layout">
        <div className="hooks-custom-hook-item">
          <button onClick={toggleVisibility} className="hooks-btn hooks-btn-primary">
            {isVisible ? 'Hide' : 'Show'} Message
          </button>
          {isVisible && <p className="hooks-custom-message">✨ Custom hook in action!</p>}
        </div>
        <div className="hooks-custom-hook-item">
          <button onClick={toggleOpen} className="hooks-btn hooks-btn-secondary">
            {isOpen ? 'Close' : 'Open'} Panel
          </button>
          {isOpen && (
            <div className="hooks-custom-panel">
              <p>This panel was toggled with a custom hook!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function ReactHooksTeacher() {
  const [expandedExample, setExpandedExample] = useState(null);

  const toggleExample = (id) => {
    setExpandedExample(expandedExample === id ? null : id);
  };

  const examples = [
    {
      id: 1,
      title: 'useState - Basic Counter',
      description: 'The most common hook. Lets you add state to functional components.',
      code: `const [count, setCount] = useState(0);

const increment = () => setCount(count + 1);

return <button onClick={increment}>{count}</button>;`,
      component: <CounterExample />,
    },
    {
      id: 2,
      title: 'useState - Multiple States',
      description: 'Use multiple useState calls to manage different pieces of state.',
      code: `const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [submitted, setSubmitted] = useState(false);

// Use each state independently`,
      component: <FormExample />,
    },
    {
      id: 3,
      title: 'useEffect - Side Effects',
      description: 'Run code after render, with optional cleanup. Handles timers, subscriptions, etc.',
      code: `useEffect(() => {
  const interval = setInterval(() => {
    setSeconds(prev => prev + 1);
  }, 1000);

  return () => clearInterval(interval); // Cleanup
}, [isRunning]); // Dependency array`,
      component: <TimerExample />,
    },
    {
      id: 4,
      title: 'useEffect - Data Fetching',
      description: 'Fetch data when component mounts or dependencies change.',
      code: `useEffect(() => {
  setLoading(true);
  fetch(\`/api/users/\${userId}\`)
    .then(res => res.json())
    .then(data => {
      setUser(data);
      setLoading(false);
    });
}, [userId]);`,
      component: <DataFetchExample />,
    },
    {
      id: 5,
      title: 'useReducer - Complex State',
      description: 'Better than useState for complex state logic with multiple actions.',
      code: `function reducer(state, action) {
  switch(action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
}

const [state, dispatch] = useReducer(reducer, initialState);`,
      component: <ReducerExample />,
    },
    {
      id: 6,
      title: 'useCallback - Memoized Functions',
      description: 'Memoize callbacks to avoid unnecessary re-renders of child components.',
      code: `const handleIncrement = useCallback(() => {
  setCount(prev => prev + 1);
}, []);

// Function stays the same across renders`,
      component: <CallbackExample />,
    },
    {
      id: 7,
      title: 'useMemo - Memoized Values',
      description: 'Cache expensive computations and only recalculate when dependencies change.',
      code: `const expensiveValue = useMemo(() => {
  return performExpensiveCalculation(count);
}, [count]);`,
      component: <MemoExample />,
    },
    {
      id: 8,
      title: 'useRef - Direct DOM Access',
      description: 'Access DOM elements directly without triggering re-renders.',
      code: `const inputRef = useRef(null);

const focusInput = () => {
  inputRef.current.focus();
};

return <input ref={inputRef} />;`,
      component: <RefExample />,
    },
    {
      id: 9,
      title: 'useContext - Share Data',
      description: 'Share data across component tree without prop drilling.',
      code: `const ThemeContext = createContext();

<ThemeContext.Provider value={theme}>
  <Child />
</ThemeContext.Provider>

const theme = useContext(ThemeContext);`,
      component: <ContextExample />,
    },
    {
      id: 10,
      title: 'Custom Hooks - useToggle',
      description: 'Create reusable hook logic by building your own hooks.',
      code: `function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = useCallback(() => {
    setValue(v => !v);
  }, []);
  return [value, toggle];
}

const [isVisible, toggleVisibility] = useToggle(true);`,
      component: <CustomHookExample />,
    },
  ];

  return (
    <div className="hooks-teacher-container">
      <style>{styles}</style>

      <header className="hooks-teacher-header">
        <h1>🎣 React Hooks & State Management</h1>
        <p className="hooks-subtitle">Master useState, useEffect, useReducer, and more</p>
      </header>

      <section className="hooks-intro-section">
        <h2>What are Hooks?</h2>
        <div className="hooks-intro-content">
          <p>
            <strong>Hooks</strong> are special functions that let you "hook into" React features. They let you use state and lifecycle features in functional components without writing class components.
          </p>
          <div className="hooks-key-points">
            <div className="hooks-point">🔄 <strong>useState</strong> - Add state to functional components</div>
            <div className="hooks-point">⚙️ <strong>useEffect</strong> - Run side effects (API calls, timers, etc.)</div>
            <div className="hooks-point">🎛️ <strong>useReducer</strong> - Complex state with multiple actions</div>
            <div className="hooks-point">💾 <strong>useCallback & useMemo</strong> - Optimize performance</div>
            <div className="hooks-point">📌 <strong>useRef</strong> - Access DOM directly</div>
            <div className="hooks-point">🌍 <strong>useContext</strong> - Share data without drilling props</div>
          </div>
        </div>
      </section>

      <section className="hooks-examples-section">
        <h2>10 Essential Hooks Patterns</h2>
        {examples.map((example) => (
          <div key={example.id} className="hooks-example-container">
            <div
              className="hooks-example-header"
              onClick={() => toggleExample(example.id)}
            >
              <div>
                <h3>#{example.id} {example.title}</h3>
                <p className="hooks-example-description">{example.description}</p>
              </div>
              <span className={`hooks-toggle-icon ${expandedExample === example.id ? 'open' : ''}`}>
                ▼
              </span>
            </div>

            {expandedExample === example.id && (
              <div className="hooks-example-content">
                <div className="hooks-code-section">
                  <h4>📝 Code:</h4>
                  <pre className="hooks-code-block">
                    <code>{example.code}</code>
                  </pre>
                </div>

                <div className="hooks-demo-section">
                  <h4>👀 Live Demo:</h4>
                  <div className="hooks-demo-box">{example.component}</div>
                </div>
              </div>
            )}
          </div>
        ))}
      </section>

      <section className="hooks-rules-section">
        <h2>⚠️ Rules of Hooks</h2>
        <div className="hooks-rules-container">
          <div className="hooks-rule">
            <span className="hooks-rule-number">1</span>
            <div>
              <strong>Only call Hooks at the top level</strong>
              <p>Don't call inside loops, conditions, or nested functions</p>
            </div>
          </div>
          <div className="hooks-rule">
            <span className="hooks-rule-number">2</span>
            <div>
              <strong>Only call Hooks from React functions</strong>
              <p>Call from functional components or custom hooks, not regular JS functions</p>
            </div>
          </div>
          <div className="hooks-rule">
            <span className="hooks-rule-number">3</span>
            <div>
              <strong>Dependencies matter in useEffect</strong>
              <p>Include all values from component scope that change over time</p>
            </div>
          </div>
        </div>
      </section>

      <section className="hooks-tips-section">
        <h2>💡 Pro Tips</h2>
        <ul className="hooks-tips-list">
          <li><strong>Start with useState</strong> - It's the foundation for managing component state</li>
          <li><strong>Use useEffect for side effects</strong> - API calls, subscriptions, timers belong here</li>
          <li><strong>Dependency array is critical</strong> - Missing dependencies can cause bugs</li>
          <li><strong>useCallback & useMemo for optimization</strong> - Only use when you have a real performance issue</li>
          <li><strong>useReducer for complex logic</strong> - When useState becomes overwhelming, switch to useReducer</li>
          <li><strong>Create custom hooks to share logic</strong> - Extract reusable hook patterns</li>
          <li><strong>useContext to avoid prop drilling</strong> - Share data across deep component trees</li>
        </ul>
      </section>
    </div>
  );
}