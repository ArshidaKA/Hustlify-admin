import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchBlogs } from "../api/blogApi";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const getBlogs = async () => {
      try {
        const { data } = await fetchBlogs();
        setBlogs(data);
      } catch (error) {
        console.error("Failed to fetch blogs:", error);
      }
    };

    getBlogs();
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Blogs</h1>
        <button
          onClick={() => navigate("/admin/add-blog")}
          className="px-5 py-2 bg-black text-white rounded-full shadow hover:bg-gray-900 transition duration-300"
        >
          + Add Blog
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow">
          <thead className="bg-gray-200 text-gray-700">
            <tr>
              <th className="py-3 px-4 text-left">Image</th>
              <th className="py-3 px-4 text-left">Title</th>
              <th className="py-3 px-4 text-left">Quote</th>
              <th className="py-3 px-4 text-left">Content</th>
              <th className="py-3 px-4 text-left">Created At</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog) => (
              <tr
                key={blog._id}
                className="border-b border-gray-200 hover:bg-gray-100"
              >
                <td className="py-3 px-4">
                  {blog.image ? (
                    <img
                      src={blog.image}
                      alt="Blog"
                      className="w-20 h-16 object-cover rounded shadow-sm"
                    />
                  ) : (
                    <span className="text-gray-400 italic">No Image</span>
                  )}
                </td>
                <td className="py-3 px-4 font-medium">{blog.title}</td>
                <td className="py-3 px-4 text-blue-700 italic">{blog.quote}</td>
                <td className="py-3 px-4 text-gray-600">
                  {blog.content?.substring(0, 80)}...
                </td>
                <td className="py-3 px-4 text-sm text-gray-500">
                  {new Date(blog.createdAt).toLocaleDateString()}
                </td>
              </tr>
            ))}
            {blogs.length === 0 && (
              <tr>
                <td colSpan="5" className="py-6 px-4 text-center text-gray-500">
                  No blogs available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Blogs;
