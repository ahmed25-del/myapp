import './App.css';
import Header from './Header';
import Post from './Content';
import SideMenu from './SideMenu';
function App() {
  return (
    <div className="App">
      <Header />
      <div className="App-body">
        <div className='App-post'>
          <Post />
          <Post />
          <Post />
          <Post />
          <Post />
        </div>
        <div className='App-sideMenu'>
          <SideMenu />
        </div>
      </div>

    </div>
  );
}
export default App;
