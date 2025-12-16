## 1. What is JSX, and why is it used?

Ans:
`JSX (JavaScript XML) is a syntax extension for JavaScript that looks like HTML.`

## 2. What is the difference between State and Props?

Ans:
`State = internal & changeable, Props = external & read-only.`
State:

- Managed within the component.

- Can change over time.

- Used for dynamic data.

Example: const [count, setCount] = useState(0);

Props:

- Passed from parent to child component.

- Read-only inside the child.

- Used for static or external data.

Example: prem={prem};

## 3. What is the useState hook, and how does it work?

Ans:
useState Hook:

- Lets functional components have state.

- Syntax: const [state, setState] = useState(initialValue)

- state = current value, setState = update function

- Updating state re-renders the component automatically.

Example:
const [count, setCount] = useState(0);
<button onClick={() => setCount(count + 1)}>
Clicked {count} times
</button>

## 4. How can you share state between components in React?

Ans:
Sharing State in React:

- Lift state up: Move state to a common parent and pass it as props to child components.

Example:
const [count, setCount] = useState(0);
<Child1 count={count} setCount={setCount} />
<Child2 count={count} />

## 5. How is event handling done in React?

Ans:

- Event Handling in React:

- Use camelCase for event names: onClick, onChange, etc.

- Pass a function (not a string) as the handler.

Example:
const handleClick = () => { console.log("Clicked"); };
<button onClick={handleClick}>Click</button>
