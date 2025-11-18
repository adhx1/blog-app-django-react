import React from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

const PostCard = ({ post, onAction }) => {

    const handleLike = async () => {
    await axiosInstance.post(`posts/${post.id}/like/`);
    onAction && onAction();
  };

  return (
   
   <div className="post-card">
      <Link to={`/posts/${post.id}`} className="post-title"><h3>{post.title}</h3></Link>
      
      <p className="post-meta">By {post.author} • {new Date(post.created_at).toLocaleString()}</p>
      
      {post.image && <img src={post.image} alt={post.title} className="post-image" />}
      
      <div className="post-actions">
        <button onClick={handleLike}>❤️ {post.likes_count || 0}</button>
        <Link to={`/posts/${post.id}`}>View</Link>
      </div>
    </div>
  );
};

export default PostCard;
