import { createContext, useReducer } from "react";

export const PostList = createContext({
  postlist: [],
  addPost: () => {},
  deletePost: () => {},
});
const postListReducer = (currPostList, action) => {
  return currPostList;
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(
    postListReducer,
    DEFAULT_POST_LIST,
  );
  const addPost = () => {};
  const deletePost = () => {};
  return (
    <PostList.Provider value={{ postList, addPost, deletePost }}>
      {children}
    </PostList.Provider>
  );
};

const DEFAULT_POST_LIST = [
  {
    id: "1",
    title: "First Post",
    body: "This is the content of the first post.",
    reactions: 2,
    userId: "user2",
    tags: ["post", "first post"],
  },
  {
    id: "2",
    title: "Second Post",
    body: "This is the content of the second post.",
    reactions: 3,
    userId: "user1",
    tags: ["post", "second post"],
  },
];
export default PostListProvider;
