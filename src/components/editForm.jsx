import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { updateBlog, fetchBlogs } from "../api/blogApi";
import axios from "axios";

const EditBlogForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    quote: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSingleBlog = async () => {
      try {
        const { data } = await axios.get(
          `https://hustlify-backend.onrender.com/api/blogs/${id}`
        );
        setFormData({
          title: data.title,
          content: data.content,
          quote: data.quote,
        });
        setImagePreview(data.image); // existing image
      } catch (error) {
        alert("Failed to fetch blog");
        console.error(error);
      }
    };

    fetchSingleBlog();
  }, [id]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { title, content, quote } = formData;
    if (!title || !content || !quote) {
      return alert("All fields except image are required!");
    }

    const updatedData = new FormData();
    updatedData.append("title", title);
    updatedData.append("content", content);
    updatedData.append("quote", quote);
    if (imageFile) {
      updatedData.append("image", imageFile);
    }

    try {
      setLoading(true);
      await updateBlog(id, updatedData);
      alert("Blog updated successfully!");
      navigate("/");
    } catch (error) {
      alert("Failed to update blog");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-6 relative">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-white p-6 rounded-2xl shadow-xl space-y-4"
      >
        <h2 className="text-2xl font-bold text-gray-800">Edit Blog</h2>

        <input
          type="text"
          name="title"
          placeholder="Blog Title"
          value={formData.title}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <textarea
          name="content"
          placeholder="Content"
          value={formData.content}
          onChange={handleChange}
          rows={6}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          name="quote"
          placeholder="Quote"
          value={formData.quote}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <div>
          <label className="block mb-1 font-medium text-gray-700">Blog Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-blue-50 file:text-blue-700
              hover:file:bg-blue-100"
          />
          {imagePreview && (
            <img
              src={imagePreview}
              alt="Preview"
              className="mt-3 w-full h-56 object-cover rounded-lg shadow"
            />
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white py-3 rounded-md text-lg font-medium hover:bg-blue-700 transition"
        >
          {loading ? "Updating..." : "Update Blog"}
        </button>
      </form>

      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="w-16 h-16 border-4 border-white border-t-blue-500 rounded-full animate-spin"></div>
          <p className="ml-4 text-white font-semibold text-lg">Updating...</p>
        </div>
      )}
    </div>
  );
};

export default EditBlogForm;
