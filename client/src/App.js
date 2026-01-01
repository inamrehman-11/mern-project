import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import GetProduct from './getproduct/getproduct';
import AddProduct from './addproduct/addproduct';
import UpdateProduct from './updateproduct/update';

function App() {
  return (
    <BrowserRouter>
      <div className="main-layout">
        
        {/* 1. Sidebar Section */}
       <div className="sidebar">

       <div className="admin-header">
           <h2>AdminPanel</h2>
        </div>

        <div className="sidebar-divider"></div>

          <Link to="/"><i className="fa-solid fa-house"></i> Dashboard</Link>
          <Link to="/"><i className="fa-solid fa-box"></i> Products</Link>
          <Link to="/add"><i className="fa-solid fa-plus"></i> Add Product</Link>
        </div>

        {/* 2. Main Content Area */}
        <div className="content">
          <Routes>
            <Route path="/" element={<GetProduct />} />
            <Route path="/add" element={<AddProduct />} />
            <Route path="/update/:id" element={<UpdateProduct />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;