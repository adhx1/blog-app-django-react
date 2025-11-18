import React, { useState } from "react";
import axiosInstance from "../api/axiosInstance";

const PostForm = ({ existingPost = null, onSuccess }) => {
  const [title, setTitle] = useState(existingPost?.title || "");
  const [content, setContent] = useState(existingPost?.content || "");
  const [image, setImage] = useState(null);
  const [tags, setTags] = useState(existingPost?.tags || "");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    formData.append("tags", tags);
    if (image) formData.append("image", image);

    try {
      if (existingPost) {
        await axiosInstance.put(`posts/${existingPost.id}/`, formData, {
        });
      } else {
        await axiosInstance.post("posts/", formData, {
        });
      }
      onSuccess && onSuccess();
    } catch (err) {
      console.error(err);
      alert("Error saving post");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="post-form">
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Content" rows={8} required />
      <input type="text" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Tags (comma separated)" />
      <input type="file" onChange={(e) => setImage(e.target.files[0])} />
      <button type="submit">{existingPost ? "Update Post" : "Create Post"}</button>
    </form>
  );
};

export default PostForm;
