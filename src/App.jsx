import Greeting from "./components/Greeting";
import Counter from "./components/Counter";
function App() {
  return (
    <div className="App">
      {/* 1. Use the Greeting component and pass a prop */}
      <Greeting name="Learner" />
      {/* 2. Horizontal Rule for separation */}
      <hr />
      {/* 3. Use the Counter component */}
      <Counter />
    </div>
  );
}
export default App;
