import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AdminBlogForm from './components/blogForm';
import Blogs from './components/Blogs';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Blogs/>} />
        <Route path="/admin/add-blog" element={<AdminBlogForm />} />
      </Routes>
    </Router>
  );
}

export default App;
