import './App.css';
import Header from './Header';
import Post from './Content';
import SideMenu from './SideMenu';
function App() {
  const desc1 = "أكاديمية ترميز لتعليم البرمجة بمختلف لغاتها و تقنياتها";
  const desc2 = "this is the hello world article";

  return (
    <div className="App">
      <Header />
      <div className="App-body">
        <div className='App-post'>
          <Post title="20" desc={desc1}>
            <h3>أكاديمية ترميز</h3>
          </Post>
          <Post title="hello world" desc={desc2} />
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
