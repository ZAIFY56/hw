import { useState } from "react";
function Counter() {
  // 1. Initialize State using the useState Hook
  // 'count' is the current state value (starts at 0)
  // 'setCount' is the function used to update the state
  const [count, setCount] = useState(0);
  // 2. Event Handlers
  const increment = () => {
    // Update the state: This causes the component to re-render
    setCount(count + 1);
  };
  const decrement = () => {
    setCount(count - 1);
  };
  // 3. Render Output
  return (
    <div>
      <h2>Simple Counter</h2>
      <p>Current count: **{count}**</p>
      <button onClick={decrement}>Decrement</button>
      <button onClick={increment}>Increment</button>
    </div>
  );
}
export default Counter;
