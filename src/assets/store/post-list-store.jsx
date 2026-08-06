import { createContext, useReducer } from "react";

export const PostList = createContext({
  postlist: [],
  addPost: () => {},
  deletePost: () => {},
});
const postListReducer = (currPostList, action) => {
  let newPostList = currPostList;
  if (action.type === "DELETE_POST") {
    newPostList = currPostList.filter(
      (post) => post.id !== action.payload.postId,
    );
  } else if (action.type === "ADD_POST") {
    newPostList = [action.payload, ...currPostList];
  }
  return newPostList;
};

const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(
    postListReducer,
    DEFAULT_POST_LIST,
  );
  const addPost = (userId, title, body, tags) => {
    const reactions = Math.floor(Math.random() * 100);
    console.log("addPost called with:", userId, title, body, tags, reactions);
    dispatchPostList({
      type: "ADD_POST",
      payload: {
        id: Date.now(),
        title: title,
        body: body,
        reactions: reactions,
        userId: userId,
        tags: tags,
      },
    });
  };

  const deletePost = (postId) => {
    dispatchPostList({
      type: "DELETE_POST",
      payload: {
        postId,
      },
    });
  };
  return (
    <PostList.Provider value={{ postList, addPost, deletePost }}>
      {children}
    </PostList.Provider>
  );
};

const DEFAULT_POST_LIST = [
  {
    id: "1",
    title: "how to use this app",
    body: "the post of yourself will appear here .To add new post go to home section and add new post ",
    reactions: 100000,
    userId: "user2",
    tags: ["how to use app", "tutorial"],
  },
  {
    id: "2",
    title: "all about this app",
    body: "in this app use can add posts of your own and see your posted posts",
    reactions: 300000,
    userId: "user1",
    tags: ["social media app", "welcome to app"],
  },
];
export default PostListProvider;
