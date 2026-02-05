import { useState } from "react";
import Post from "./Post.jsx";
import PostForm from "./PostForm.jsx";

export default function Home({ user }) {
  const [posts, setPosts] = useState([]);

  const addPost = (text) => {
    const newPost = {
      id: Date.now(),
      text,
      likes: 0,
    };
    setPosts([newPost, ...posts]);
  };

  const likePost = (id) => {
    setPosts(
      posts.map((p) =>
        p.id === id ? { ...p, likes: p.likes + 1 } : p
      )
    );
  };

  const deletePost = (id) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  const editPost = (id, newText) => {
    setPosts(
      posts.map((p) =>
        p.id === id ? { ...p, text: newText } : p
      )
    );
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
      
      {/* WELCOME */}
      <h2 style={{ marginBottom: "20px" }}>
        Welcome to CodeLeap network!
      </h2>

      {/* se quiser com username:
      <h2>Welcome, {user}!</h2>
      */}

      <PostForm addPost={addPost} />

      {posts.map((post) => (
        <Post
          key={post.id}
          post={post}
          likePost={likePost}
          deletePost={deletePost}
          editPost={editPost}
        />
      ))}
    </div>
  );
}
