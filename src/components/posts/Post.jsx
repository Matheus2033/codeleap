import { useState } from "react";

export default function Post({ post, likePost, deletePost, editPost }) {
  const [liked, setLiked] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editedText, setEditedText] = useState(post.text);

  const handleLike = () => {
    if (!liked) {
      likePost(post.id);
      setLiked(true);
    } else {
      setLiked(false);
    }
  };

  const handleEdit = () => {
    if (editing) {
      editPost(post.id, editedText);
    }
    setEditing(!editing);
  };

  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "12px",
      padding: "12px 16px",
      marginBottom: "12px",
      boxShadow: "0px 2px 8px rgba(0,0,0,0.1)"
    }}>
      {editing ? (
        <textarea
          value={editedText}
          onChange={(e) => setEditedText(e.target.value)}
          style={{ width: "100%", padding: "8px", borderRadius: "8px" }}
        />
      ) : (
        <p>{post.text}</p>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button
          onClick={handleLike}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "16px",
            color: liked ? "red" : "gray"
          }}
        >
          {liked ? "❤️" : "🤍"} Like
        </button>

        <span>{post.likes} likes</span>

        <div>
          <button
            onClick={handleEdit}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "blue",
              marginRight: "8px"
            }}
          >
            {editing ? "Save" : "Edit"}
          </button>

          <button
            onClick={() => deletePost(post.id)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "red"
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
