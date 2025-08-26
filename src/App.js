import logo from "./logo.svg";
import "./App.css";

function App() {
  const tasks = [
    { id: 1, title: "doing my home work" },
    { id: 2, title: "reading my book" },
    { id: 3, title: "go to eat" },
    { id: 4, title: "clear my room" },
  ];

  const myTaskList = tasks.map((task) => {
    return (
      <li key={task.id} style={{ background: "green" }}>
        {task.title}
      </li>
    );
  });

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to refresh.
        </p>

        <div>
          <ul>{myTaskList}</ul>
        </div>

        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
