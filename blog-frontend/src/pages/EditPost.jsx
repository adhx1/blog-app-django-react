import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import PostForm from "../components/PostForm";
import "../styles/register.css";

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const load = async () => {
      const res = await axiosInstance.get(`posts/${id}/`);
      setPost(res.data);
    };
    load();
  }, [id]);

  return post ? (
    <div className="page-container">
      <h2>Edit Post</h2>
      <PostForm existingPost={post} onSuccess={() => navigate(`/posts/${id}`)} />
    </div>
  ) : <div className="page-container"><p>Loading...</p></div>;
};

export default EditPost;
