import React, { useState, useEffect } from 'react';
import './App.css';

const SUBJECTS_LIST = [
  'Toán', 'Lý', 'Hóa', 'Văn', 'Anh', 
  'Sinh', 'Sử', 'Địa', 'Tin', 'Công Nghệ'
];

function SubjectSelector() {
  // 1. KHỞI TẠO: Đọc JSON -> Array
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favoriteSubjects');
    if (!saved) return []; // Nếu chưa có gì, trả về mảng rỗng
    
    try {
      return JSON.parse(saved); // Cố gắng giải mã JSON
    } catch (error) {
      console.error("Lỗi dữ liệu cũ:", error);
      return []; // Nếu lỗi, trả về mảng rỗng để an toàn
    }
  });

  // 2. LƯU TRỮ: Array -> JSON
  useEffect(() => {
    localStorage.setItem('favoriteSubjects', JSON.stringify(favorites));
  }, [favorites]);

  // 3. LOGIC: Toggle (Chọn/Bỏ chọn)
  const toggleSubject = (subject) => {
    setFavorites(prev => {
      if (prev.includes(subject)) {
        // Nếu đã có -> Lọc bỏ ra khỏi mảng
        return prev.filter(item => item !== subject);
      } else {
        // Nếu chưa có -> Thêm vào mảng
        return [...prev, subject];
      }
    });
  };

  return (
    <div className="subject-container">
      <h2>Chọn Môn Học Yêu Thích</h2>
      <p>Đã chọn: <strong>{favorites.length}</strong> môn</p>

      <div className="subject-grid">
        {SUBJECTS_LIST.map(sub => {
          const isSelected = favorites.includes(sub);
          return (
            <button
              key={sub}
              // Thêm class 'active' nếu môn đã được chọn
              className={`subject-badge ${isSelected ? 'active' : ''}`}
              onClick={() => toggleSubject(sub)}
            >
              {sub} {isSelected && '✓'}
            </button>
          );
        })}
      </div>

      {favorites.length > 0 && (
        <button 
          className="btn-danger" 
          onClick={() => setFavorites([])} // Reset về mảng rỗng
        >
          🗑️ Xóa tất cả
        </button>
      )}

      {/* Hiển thị danh sách kết quả bên dưới */}
      <div className="result-list">
        Danh sách: {favorites.join(', ')}
      </div>
    </div>
  );
}

export default SubjectSelector;