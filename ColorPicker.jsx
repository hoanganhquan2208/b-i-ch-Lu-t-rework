// src/ColorPicker.jsx
import React, { useState, useEffect } from 'react';
import './ColorPicker.css'; // Chúng ta sẽ tạo file CSS này ở Bước 2

const COLORS = [
  '#FF5733', // Đỏ cam
  '#33FF57', // Xanh lá
  '#3357FF', // Xanh dương
  '#F333FF', // Tím
  '#FFFF33', // Vàng
  '#33FFFF', // Cyan
];

const DEFAULT_COLOR = '#ffffff';

const ColorPicker = () => {
  // 1. KHỞI TẠO STATE (Lazy Initialization)
  // Đọc từ localStorage ngay lúc khởi tạo để tránh bị nháy màu khi load trang
  const [selectedColor, setSelectedColor] = useState(() => {
    const savedColor = localStorage.getItem('favoriteColor');
    return savedColor ? savedColor : DEFAULT_COLOR;
  });

  // 2. EFFECT: LƯU VÀO LOCALSTORAGE
  // Chạy mỗi khi selectedColor thay đổi
  useEffect(() => {
    localStorage.setItem('favoriteColor', selectedColor);
  }, [selectedColor]);

  // 3. HÀM RESET
  const handleReset = () => {
    setSelectedColor(DEFAULT_COLOR);
    // Lưu ý: useEffect sẽ tự chạy và lưu lại màu trắng vào localStorage sau dòng này
  };

  return (
    <div className="cp-container">
      <h2 className="cp-title">🎨 Bài Tập 1: Màu Nền Yêu Thích</h2>

      {/* Ô Preview */}
      <div 
        className="cp-preview" 
        style={{ backgroundColor: selectedColor }}
      >
        <p>Màu đang chọn: <strong>{selectedColor}</strong></p>
      </div>

      {/* Danh sách màu */}
      <div className="cp-palette">
        {COLORS.map((color) => (
          <button
            key={color}
            className={`cp-btn ${selectedColor === color ? 'active' : ''}`}
            style={{ backgroundColor: color }}
            onClick={() => setSelectedColor(color)}
            title={`Chọn màu ${color}`}
          />
        ))}
      </div>

      {/* Nút Reset */}
      <button className="cp-reset-btn" onClick={handleReset}>
        🔄 Đặt lại mặc định
      </button>
    </div>
  );
};

export default ColorPicker;