import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AdminBlogForm from './components/blogForm';
import Blogs from './components/Blogs';
import EditBlogForm from './components/editForm';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Blogs/>} />
        <Route path="/admin/add-blog" element={<AdminBlogForm />} />
        <Route path="/admin/edit-blog/:id" element={<EditBlogForm/>} />

      </Routes>
    </Router>
  );
}

export default App;
