// blogApi.js
import axios from "axios";

const API = axios.create({
  baseURL: "https://hustlify-backend.onrender.com/api",
});

export const createBlog = (formData) =>
  API.post("/blogs/add", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const fetchBlogs = () => API.get("/blogs");

// New: delete blog
export const deleteBlog = (id) => API.delete(`/blogs/${id}`);

// New: update blog (formData contains updated values)
export const updateBlog = (id, formData) =>
  API.put(`/blogs/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
