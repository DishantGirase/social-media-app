import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Header from "./assets/components/header";
import Footer from "./assets/components/footer";
import Sidebar from "./assets/components/sidebar";
import CreatePost from "./assets/components/createPost";
import PostList from "./assets/components/postList";
import { useState } from "react";
import PostListProvider from "./assets/store/post-list-store";
function App() {
  const [selectedTab, setSelectedtab] = useState("home");
  return (
    <>
      <PostListProvider>
        {" "}
        <div className="app-container">
          <Sidebar
            selectedTab={selectedTab}
            setSelectedtab={setSelectedtab}
          ></Sidebar>
          <div className="content">
            <Header></Header>
            {selectedTab === "home" ? (
              <PostList></PostList>
            ) : (
              <CreatePost></CreatePost>
            )}

            <Footer></Footer>
          </div>
        </div>
      </PostListProvider>
    </>
  );
}

export default App;
