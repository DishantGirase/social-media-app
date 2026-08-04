import PostCard from "./postCard";
import { PostList as postData } from "../store/post-list-store";
import { useContext } from "react";
const PostList = () => {
  const { postList } = useContext(postData);
  return (
    <>
      {postList.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </>
  );
};
export default PostList;
