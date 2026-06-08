import React, { useState } from 'react';

// ============================================================================
// EXAMPLE 1: Basic Props
// ============================================================================
function Greeting({ name, age }) {
  return (
    <div className="example-card">
      <p className="code-output">
        Hello, {name}! You are {age} years old.
      </p>
    </div>
  );
}

// ============================================================================
// EXAMPLE 2: Props with Default Values
// ============================================================================
function Welcome({ title = 'Welcome', message = 'Hello there!' }) {
  return (
    <div className="example-card">
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );
}

// ============================================================================
// EXAMPLE 3: Props.children
// ============================================================================
function Card({ children, bgColor = '#f0f0f0', title }) {
  return (
    <div className="card-wrapper" style={{ backgroundColor: bgColor }}>
      {title && <h3 className="card-title">{title}</h3>}
      <div className="card-content">{children}</div>
    </div>
  );
}

// ============================================================================
// EXAMPLE 4: Multiple Props & Destructuring
// ============================================================================
function UserProfile({ user }) {
  const { name, email, city, isActive } = user;
  return (
    <div className="example-card">
      <div className="profile-item">
        <strong>Name:</strong> {name}
      </div>
      <div className="profile-item">
        <strong>Email:</strong> {email}
      </div>
      <div className="profile-item">
        <strong>City:</strong> {city}
      </div>
      <div className="profile-item">
        <strong>Status:</strong> <span className={isActive ? 'active' : 'inactive'}>
          {isActive ? '🟢 Active' : '🔴 Inactive'}
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// EXAMPLE 5: Function Props (Event Handlers)
// ============================================================================
function Counter({ initialCount = 0, onCountChange }) {
  const [count, setCount] = useState(initialCount);

  const handleIncrement = () => {
    const newCount = count + 1;
    setCount(newCount);
    if (onCountChange) onCountChange(newCount);
  };

  return (
    <div className="example-card">
      <div className="counter-display">{count}</div>
      <button onClick={handleIncrement} className="btn btn-primary">
        Increment
      </button>
    </div>
  );
}

// ============================================================================
// EXAMPLE 6: Array Props
// ============================================================================
function TodoList({ todos = [] }) {
  return (
    <div className="example-card">
      <ul className="todo-list">
        {todos.length === 0 ? (
          <li className="empty">No todos yet</li>
        ) : (
          todos.map((todo, index) => (
            <li key={index} className={todo.completed ? 'completed' : ''}>
              {todo.completed ? '✅' : '⭕'} {todo.text}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

// ============================================================================
// EXAMPLE 7: Conditional Rendering with Props
// ============================================================================
function Alert({ type = 'info', message, dismissible = false, onDismiss }) {
  const [dismissed, setDismiss] = useState(false);

  if (dismissed) return null;

  const alertClasses = `alert alert-${type}`;

  return (
    <div className={alertClasses}>
      <span className="alert-message">{message}</span>
      {dismissible && (
        <button
          className="alert-close"
          onClick={() => {
            setDismiss(true);
            if (onDismiss) onDismiss();
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
}

// ============================================================================
// EXAMPLE 8: Spread Operator with Props
// ============================================================================
function Button({ variant = 'primary', size = 'md', children, ...restProps }) {
  return (
    <button className={`btn btn-${variant} btn-${size}`} {...restProps}>
      {children}
    </button>
  );
}

// ============================================================================
// Main Teaching Component
// ============================================================================
export default function ReactPropsTeacher() {
  const [userCountData, setUserCountData] = useState(0);
  const [expandedExample, setExpandedExample] = useState(null);

  const sampleUser = {
    name: 'Alice Johnson',
    email: 'alice@example.com',
    city: 'San Francisco',
    isActive: true,
  };

  const sampleTodos = [
    { text: 'Learn React Props', completed: true },
    { text: 'Build a component library', completed: true },
    { text: 'Master React hooks', completed: false },
  ];

  const toggleExample = (id) => {
    setExpandedExample(expandedExample === id ? null : id);
  };

  const examples = [
    {
      id: 1,
      title: 'Basic Props',
      description: 'Props are like function parameters. They pass data from parent to child components.',
      code: `<Greeting name="Sarah" age={25} />`,
      component: <Greeting name="Sarah" age={25} />,
    },
    {
      id: 2,
      title: 'Default Props',
      description: 'Assign default values to props using parameter defaults in the function signature.',
      code: `<Welcome title="Hey!" message="Welcome back!" />
<Welcome /> {/* Uses defaults */}`,
      component: (
        <>
          <Welcome title="Hey!" message="Welcome back!" />
          <Welcome />
        </>
      ),
    },
    {
      id: 3,
      title: 'Props.children',
      description: 'The children prop lets you pass elements inside a component (between opening and closing tags).',
      code: `<Card title="About" bgColor="#e8f5e9">
  <p>This content is passed as children</p>
</Card>`,
      component: (
        <Card title="About" bgColor="#e8f5e9">
          <p>This content is passed as children</p>
        </Card>
      ),
    },
    {
      id: 4,
      title: 'Object Destructuring',
      description: 'Extract object properties directly in the function parameters for cleaner code.',
      code: `const sampleUser = {
  name: 'Alice',
  email: 'alice@example.com',
  city: 'San Francisco',
  isActive: true
};
<UserProfile user={sampleUser} />`,
      component: <UserProfile user={sampleUser} />,
    },
    {
      id: 5,
      title: 'Function Props',
      description: 'Pass functions as props to handle events. The child can call them to communicate with parent.',
      code: `<Counter 
  initialCount={0} 
  onCountChange={(newCount) => console.log(newCount)} 
/>`,
      component: (
        <Counter
          initialCount={0}
          onCountChange={(newCount) => setUserCountData(newCount)}
        />
      ),
    },
    {
      id: 6,
      title: 'Array Props',
      description: 'Pass arrays to components and map through them to create lists.',
      code: `<TodoList todos={[
  { text: 'Learn React Props', completed: true },
  { text: 'Build components', completed: true },
  { text: 'Master hooks', completed: false }
]} />`,
      component: <TodoList todos={sampleTodos} />,
    },
    {
      id: 7,
      title: 'Conditional Rendering',
      description: 'Use props to control what gets rendered (if/else logic inside components).',
      code: `<Alert type="success" message="All done!" dismissible={true} />
<Alert type="error" message="Something went wrong!" />`,
      component: (
        <>
          <Alert type="success" message="✓ All done!" dismissible={true} />
          <Alert type="error" message="✗ Something went wrong!" />
        </>
      ),
    },
    {
      id: 8,
      title: 'Spread Operator (...)',
      description: 'Use ...restProps to pass remaining props directly to HTML elements.',
      code: `<Button variant="success" size="lg" onClick={handleClick}>
  Click Me
</Button>`,
      component: (
        <Button variant="success" size="lg" onClick={() => alert('Clicked!')}>
          Click Me
        </Button>
      ),
    },
  ];

  return (
    <div className="teacher-container">
      <header className="teacher-header">
        <h1>🎓 React Props Teaching Guide</h1>
        <p className="subtitle">
          Learn how to pass data between components using props
        </p>
      </header>

      <section className="intro-section">
        <h2>What are Props?</h2>
        <div className="intro-content">
          <p>
            <strong>Props</strong> (short for "properties") are how React components talk to each other. They're like function parameters—you pass data into a component, and it uses that data to render.
          </p>
          <div className="key-points">
            <div className="point">📤 <strong>Pass down</strong> data from parent to child</div>
            <div className="point">🔒 <strong>Read-only</strong> - children can't modify parent props</div>
            <div className="point">♻️ <strong>Reusable</strong> - use same component with different props</div>
            <div className="point">🔄 <strong>Dynamic</strong> - component updates when props change</div>
          </div>
        </div>
      </section>

      <section className="examples-section">
        <h2>8 Essential Props Patterns</h2>
        {examples.map((example) => (
          <div
            key={example.id}
            className="example-container"
            onClick={() => toggleExample(example.id)}
          >
            <div className="example-header">
              <div>
                <h3>#{example.id} {example.title}</h3>
                <p className="example-description">{example.description}</p>
              </div>
              <span className={`toggle-icon ${expandedExample === example.id ? 'open' : ''}`}>
                ▼
              </span>
            </div>

            {expandedExample === example.id && (
              <div className="example-content">
                <div className="code-section">
                  <h4>📝 Code:</h4>
                  <pre className="code-block">
                    <code>{example.code}</code>
                  </pre>
                </div>

                <div className="demo-section">
                  <h4>👀 Live Demo:</h4>
                  <div className="demo-box">{example.component}</div>
                </div>
              </div>
            )}
          </div>
        ))}
      </section>

      <section className="tips-section">
        <h2>💡 Pro Tips</h2>
        <ul className="tips-list">
          <li>
            <strong>Use destructuring</strong> - Extract props in the function parameters for cleaner code
          </li>
          <li>
            <strong>Set defaults</strong> - Use default parameter values so components work without all props
          </li>
          <li>
            <strong>Props are immutable</strong> - If you need to change data, use state instead
          </li>
          <li>
            <strong>Pass functions as props</strong> - Let child components communicate back to parents
          </li>
          <li>
            <strong>Use prop names wisely</strong> - Clear names like <code>onClickHandler</code> for callbacks
          </li>
          <li>
            <strong>Spread operator</strong> - Use <code>{"{}{...props{}"}</code> to forward props to child elements
          </li>
        </ul>
      </section>

      {userCountData > 0 && (
        <div className="counter-info">
          <p>You incremented the counter to <strong>{userCountData}</strong> above! 🎉</p>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// STYLES
// ============================================================================
const styles = `
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  padding: 20px;
}

.teacher-container {
  max-width: 900px;
  margin: 0 auto;
  background: white;
  border-radius: 16px;
  padding: 40px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.teacher-header {
  text-align: center;
  margin-bottom: 40px;
}

.teacher-header h1 {
  font-size: 2.5em;
  color: #333;
  margin-bottom: 10px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  font-size: 1.1em;
  color: #666;
}

.intro-section {
  background: #f8f9fa;
  padding: 30px;
  border-radius: 12px;
  margin-bottom: 40px;
  border-left: 4px solid #667eea;
}

.intro-section h2 {
  color: #333;
  margin-bottom: 20px;
}

.intro-content p {
  font-size: 1.05em;
  line-height: 1.6;
  color: #555;
  margin-bottom: 20px;
}

.key-points {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.point {
  background: white;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #ddd;
  line-height: 1.5;
  font-size: 0.95em;
}

.examples-section {
  margin-bottom: 40px;
}

.examples-section h2 {
  color: #333;
  margin-bottom: 25px;
  font-size: 1.8em;
}

.example-container {
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  margin-bottom: 20px;
  overflow: hidden;
  transition: all 0.3s ease;
  cursor: pointer;
}

.example-container:hover {
  border-color: #667eea;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.1);
}

.example-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: linear-gradient(135deg, #f5f7fa 0%, #f0f0f0 100%);
  transition: background 0.3s ease;
}

.example-container:hover .example-header {
  background: linear-gradient(135deg, #ede7f6 0%, #e8eaf6 100%);
}

.example-header h3 {
  color: #333;
  margin-bottom: 8px;
  font-size: 1.2em;
}

.example-description {
  color: #666;
  font-size: 0.95em;
  margin: 0;
}

.toggle-icon {
  font-size: 1.2em;
  color: #667eea;
  transition: transform 0.3s ease;
}

.toggle-icon.open {
  transform: rotate(180deg);
}

.example-content {
  padding: 30px;
  background: white;
  border-top: 2px solid #e0e0e0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
}

@media (max-width: 768px) {
  .example-content {
    grid-template-columns: 1fr;
  }
}

.code-section h4,
.demo-section h4 {
  color: #333;
  margin-bottom: 12px;
  font-size: 0.95em;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.code-block {
  background: #1e1e1e;
  color: #d4d4d4;
  padding: 15px;
  border-radius: 8px;
  overflow-x: auto;
  font-family: 'Courier New', monospace;
  font-size: 0.9em;
  line-height: 1.5;
}

.demo-box {
  border: 2px dashed #ddd;
  padding: 20px;
  border-radius: 8px;
  background: #fafafa;
  min-height: 120px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.example-card {
  background: white;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #eee;
  margin-bottom: 15px;
}

.example-card:last-child {
  margin-bottom: 0;
}

.code-output {
  font-family: monospace;
  background: #f5f5f5;
  padding: 12px;
  border-radius: 6px;
  border-left: 3px solid #667eea;
  color: #333;
  font-size: 0.95em;
}

.card-wrapper {
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #ddd;
}

.card-title {
  color: #333;
  margin-bottom: 12px;
  font-size: 1.1em;
}

.card-content {
  color: #555;
  line-height: 1.6;
}

.profile-item {
  padding: 12px 0;
  border-bottom: 1px solid #eee;
  font-size: 0.95em;
}

.profile-item:last-child {
  border-bottom: none;
}

.active {
  color: #4caf50;
}

.inactive {
  color: #f44336;
}

.counter-display {
  font-size: 2.5em;
  font-weight: bold;
  color: #667eea;
  text-align: center;
  margin-bottom: 15px;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.95em;
  font-weight: 500;
  transition: all 0.3s ease;
  display: inline-block;
}

.btn-primary {
  background: #667eea;
  color: white;
}

.btn-primary:hover {
  background: #5568d3;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.btn-success {
  background: #4caf50;
  color: white;
}

.btn-success:hover {
  background: #45a049;
}

.btn-lg {
  padding: 12px 24px;
  font-size: 1em;
}

.todo-list {
  list-style: none;
}

.todo-list li {
  padding: 12px;
  border-bottom: 1px solid #eee;
  font-size: 0.95em;
}

.todo-list li:last-child {
  border-bottom: none;
}

.todo-list li.completed {
  color: #999;
  text-decoration: line-through;
}

.todo-list li.empty {
  color: #999;
  text-align: center;
  font-style: italic;
}

.alert {
  padding: 15px 20px;
  border-radius: 8px;
  margin-bottom: 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.95em;
}

.alert-info {
  background: #e3f2fd;
  color: #1976d2;
  border-left: 4px solid #1976d2;
}

.alert-success {
  background: #e8f5e9;
  color: #388e3c;
  border-left: 4px solid #388e3c;
}

.alert-error {
  background: #ffebee;
  color: #c62828;
  border-left: 4px solid #c62828;
}

.alert-close {
  background: none;
  border: none;
  font-size: 1.2em;
  cursor: pointer;
  opacity: 0.7;
  transition: opacity 0.2s;
}

.alert-close:hover {
  opacity: 1;
}

.tips-section {
  background: #fff3e0;
  padding: 30px;
  border-radius: 12px;
  margin-bottom: 30px;
  border-left: 4px solid #ff9800;
}

.tips-section h2 {
  color: #333;
  margin-bottom: 20px;
}

.tips-list {
  list-style: none;
  padding: 0;
}

.tips-list li {
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 152, 0, 0.2);
  font-size: 0.95em;
  line-height: 1.6;
  color: #555;
}

.tips-list li:last-child {
  border-bottom: none;
}

.tips-list strong {
  color: #ff9800;
}

.tips-list code {
  background: #ffe0b2;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: monospace;
  font-size: 0.9em;
}

.counter-info {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  border-radius: 12px;
  text-align: center;
  font-size: 1.1em;
  margin-top: 30px;
}

.counter-info strong {
  font-size: 1.3em;
}
`;

// Inject styles into document
if (typeof document !== 'undefined') {
  const styleTag = document.createElement('style');
  styleTag.innerHTML = styles;
  document.head.appendChild(styleTag);
}
