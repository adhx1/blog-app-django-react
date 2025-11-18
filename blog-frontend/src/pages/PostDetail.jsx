import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import CommentSection from "../components/CommentSection";
import "../styles/postdetail.css";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const { user } = useContext(AuthContext);

  const fetchPost = async () => {
    try {
      const res = await axiosInstance.get(`posts/${id}`);
      setPost(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch post");
    }
  }
    useEffect(() => {
      fetchPost();
    }, [id]);

    const handleDelete = async () => {
      if (!window.confirm("Delete this post?")) return;

      try {
        await axiosInstance.delete(`posts/${id}/`);
        navigate("/");
      } catch (error) {
        console.error(error);
        alert("Failed to delete post");
      }
    };
    
    const handleEdit = () => navigate(`/edit/${id}`);

    if (!post)
      return (
  <div className="postdetail-container">
          <p>Loading...</p>
        </div>
      );
      console.log("POST AUTHOR =", post.author);
     console.log("LOGGED IN USER =", user?.username);

  return (
    
    <div className="postdetail-container">
      <h2>{post.title}</h2>
      <p className="post-meta">By {post.author} • {new Date(post.created_at).toLocaleString()}</p>
      {post.image && <img src={post.image} alt={post.title} className="detail-image" />}
      <div className="post-content">{post.content}</div>

      <div className="detail-actions">
        <button onClick={() => axiosInstance.post(`posts/${id}/like/`).then(fetchPost)}>❤️ {post.likes_count || 0}</button>
        
        {/* Only show edit/delete for author — backend should enforce permission; frontend check optional */}
       {post.author === user?.username && (
  <>
    <button onClick={handleEdit}>Edit</button>
    <button onClick={handleDelete}>Delete</button>
  </>
    

)}

      </div>

      <CommentSection postId={id} comments={post.comments || []} onAction={fetchPost} />
    </div>
  );
};


export default PostDetail;