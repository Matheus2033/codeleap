import { useState } from "react";

export default function Comments({ postId, comments, addComment }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text) return;

    addComment(postId, { id: Date.now(), text });
    setText("");
  };

  const postComments = comments.filter(c => c.postId === postId);

  return (
    <div style={{ marginTop: "10px", paddingLeft: "10px" }}>
      <h4>Comentários</h4>
      {postComments.length === 0 && <p>Nenhum comentário ainda.</p>}

      {postComments.map(c => (
        <div key={c.id} style={{ borderBottom: "1px solid #eee", padding: "5px 0" }}>
          {c.text}
        </div>
      ))}

      <form onSubmit={handleSubmit} style={{ marginTop: "5px" }}>
        <input
          type="text"
          placeholder="Adicione um comentário..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ width: "70%", marginRight: "5px" }}
        />
        <button type="submit">Comentar</button>
      </form>
    </div>
  );
}
