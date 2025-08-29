import "./App.css";
import Header from "./Header";
import Post from "./Content";
import SideMenu from "./SideMenu";
function App() {
  const desc1 = "أكاديمية ترميز لتعليم البرمجة بمختلف لغاتها و تقنياتها";
  const desc2 = "this is the hello world article";

  const posts = [
    {
      id: 1,
      title: "20",
      children: "أكاديمية ترميز",
      desc: desc1,
    },
    {
      id: 2,
      title: "hello world",
      children: "",
      desc: desc2,
    },
  ];

  const postsList = posts.map((post) => {
    return (
      <Post key={post.id} title={post.title} desc={post.desc}>
        <h3>{post.children}</h3>
      </Post>
    );
  });

  return (
    <div className="App">
      <Header />
      <div className="App-body">
        <div className="App-post">{postsList}</div>
        <div className="App-sideMenu">
          <SideMenu />
        </div>
      </div>
    </div>
  );
}
export default App;
