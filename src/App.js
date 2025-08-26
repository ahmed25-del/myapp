import logo from './logo.svg';
import './App.css';
import Article from './Article';
function App() {
  const desc1 = `sfjiqsofhiq
  dskdji`;
  const desc2 = `dsqdsq
  dskdji`;
  const desc3 = `estsv
  dskdji`;
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to refresh.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <Article name="ahmed" email="ahmed@gmail.com" date="1996" desc={desc1} >
          <div style={{ background: "green", color: "white" }}>
            <h3>hello world</h3>
          </div>
        </Article>
        <Article name="weal" email="weal@gmail.com" date="2000" desc={desc2} />
        <Article name="mohamed" email="mohamed@gmail.com" date="2001" desc={desc3} />
        <Article name="hamza" email="hamza@gmail.com" date="2005" />
      </header>
    </div>
  );
}


export default App;
