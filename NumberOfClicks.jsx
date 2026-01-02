import React, { useState, useEffect } from 'react';
import './App.css'; 

function ClickCounter() {
  // 1. KHỞI TẠO: Đọc và chuyển đổi String -> Number
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem('clickCount');
    // Nếu có dữ liệu thì parse sang số thập phân (cơ số 10), nếu không thì bằng 0
    return savedCount !== null ? parseInt(savedCount, 10) : 0;
  });

  // 2. LƯU TRỮ: Chuyển đổi Number -> String
  useEffect(() => {
    localStorage.setItem('clickCount', count.toString());
  }, [count]);

  // 3. XỬ LÝ: Reset
  const handleReset = () => {
    setCount(0);
    // localStorage tự cập nhật nhờ useEffect
  };

  return (
    <div className="counter-container">
      <h2>Đếm Số Lần Bấm</h2>
      
      {/* Hiển thị số lớn */}
      <div className="count-display">{count}</div>

      <div className="button-group">
        <button 
          className="btn-primary" 
          onClick={() => setCount(prev => prev + 1)}
        >
          👆 Bấm vào đây
        </button>

        <button 
          className="btn-secondary" 
          onClick={handleReset}
        >
          🔄 Đặt lại về 0
        </button>
      </div>
    </div>
  );
}

export default ClickCounter;