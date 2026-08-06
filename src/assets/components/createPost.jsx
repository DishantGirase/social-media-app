import { useRef } from "react";
import { useContext } from "react";
import { PostList } from "../store/post-list-store";
const CreatePost = () => {
  const { addPost } = useContext(PostList);

  const userIdRef = useRef();
  const titleRef = useRef();
  const bodyRef = useRef();
  const tagsRef = useRef();

  const handleOnSubmit = (e) => {
    e.preventDefault();
    const userId = userIdRef.current.value;
    const title = titleRef.current.value;
    const body = bodyRef.current.value;
    const tags = tagsRef.current.value.split(",").map((tag) => tag.trim());

    addPost(userId, title, body, tags);
    userIdRef.current.value = "";
    titleRef.current.value = "";
    bodyRef.current.value = "";
    tagsRef.current.value = "";
  };
  return (
    <form className="create-post" onSubmit={handleOnSubmit}>
      <div className="mb-3">
        <label className="form-check-label" htmlFor="userId">
          User ID
        </label>
        <input
          type="text"
          ref={userIdRef}
          className="form-control"
          id="userId"
          placeholder="Enter User ID Here..."
        />
      </div>
      <div className="mb-3">
        <label className="form-check-label" htmlFor="title">
          Post Title
        </label>
        <input
          type="text"
          ref={titleRef}
          className="form-control"
          id="title"
          placeholder="Enter Post Title Here..."
        />
      </div>
      <div className="mb-3">
        <label className="form-check-label" htmlFor="body">
          Post Caption
        </label>
        <textarea
          type="text"
          ref={bodyRef}
          rows="3"
          className="form-control"
          id="body"
          placeholder="Enter Post Caption Here..."
        />
      </div>
      <div className="mb-3">
        <label className="form-check-label" htmlFor="tags">
          hashTags (comma separated)
        </label>
        <input
          type="text"
          ref={tagsRef}
          className="form-control"
          id="tags"
          placeholder="ex: bestday, awesome, happy"
        />
      </div>
      <button type="submit" className="btn btn-primary">
        Post
      </button>
    </form>
  );
};
export default CreatePost;
