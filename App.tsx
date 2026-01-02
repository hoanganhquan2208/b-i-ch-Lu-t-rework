import React from 'react';
import { BrowserRouter, Routes, Route, Outlet, Link } from 'react-router-dom';
import './App.css'; // Hoặc './App.css' tùy tên file css của bạn
import MainLayout from './layout/layout'
import GioiThieu from './pages/aboutme'

// --- 1. Tạo các Component trang con (Viết gộp ở đây cho nhanh) ---
const Home = () => (
  <div style={{ padding: '20px' }}>
    <h1 style={{ color: '#2c3e50' }}>🏠 Trang Chủ</h1>
    <p>Chào mừng bạn đến với ứng dụng React Router!</p>
  </div>
);


// --- 3. Cấu hình Router (App chính) ---
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<GioiThieu />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}