import React from "react";
import PostForm from "../components/PostForm";
import { useNavigate } from "react-router-dom";
import "../styles/createpost.css";

const CreatePost = () => {
  const navigate = useNavigate();
  return (
    <div className="page-container">
      <h2>Create Post</h2>
      <PostForm onSuccess={() => navigate("/")} />
    </div>
  );
};

export default CreatePost;
