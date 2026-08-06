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
    <PostListProvider>
      <div className="app-shell">
        <Header />
        <main className="app-content">
          <aside className="sidebar-panel">
            <Sidebar
              selectedTab={selectedTab}
              setSelectedtab={setSelectedtab}
            />
          </aside>

          <section className="main-panel">
            {selectedTab === "home" ? <PostList /> : <CreatePost />}
          </section>
        </main>
        <Footer />
      </div>
    </PostListProvider>
  );
}

export default App;
