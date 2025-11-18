import React, { useState } from "react";
import axiosInstance from "../api/axiosInstance";

const CommentSection = ({ postId, comments = [], onAction }) => {
  const [text, setText] = useState("");

  const handleComment = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post("comments/", { post: postId, text });
      setText("");
      onAction && onAction();
    } catch (err) {
      console.error(err);
      alert("Comment failed");
    }
  };

  return (
    <div className="comments">
      <h4>Comments ({comments.length})</h4>
      <div className="comments-list">
        {comments.map((c) => (
          <div key={c.id} className="comment">
            <strong>{c.user}</strong> <span className="comment-time">{new Date(c.created_at).toLocaleString()}</span>
            <p>{c.text}</p>
            {/* For replies you could show nested c.replies */}
          </div>
        ))}
      </div>
      <form onSubmit={handleComment} className="comment-form">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a comment..." required />
        <button type="submit">Post</button>
      </form>
    </div>
  );
};

export default CommentSection;
