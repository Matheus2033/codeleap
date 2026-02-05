import Post from "./Post.jsx";

export default function PostList({ posts, likePost, deletePost }) {
  return (
    <div>
      {posts.map(post => (
        <Post key={post.id} post={post} likePost={likePost} deletePost={deletePost} />
      ))}
    </div>
  );
}
