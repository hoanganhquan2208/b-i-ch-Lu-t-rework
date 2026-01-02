// src/UserSettings.jsx
import React, { useState, useEffect } from 'react';
import './UserSettings.css'; // Import file CSS

const UserSettings = () => {
  // 1. STATE: Quản lý toàn bộ cấu hình trong 1 Object
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('userSettings');
    const defaultSettings = {
      name: '',
      email: '',
      language: 'vi', // Mặc định tiếng Việt
      theme: 'light', // Mặc định sáng
      notifications: true
    };
    
    // Nếu có dữ liệu cũ thì parse, nếu lỗi hoặc không có thì dùng mặc định
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return defaultSettings;
      }
    }
    return defaultSettings;
  });

  // State thông báo thành công
  const [showSuccess, setShowSuccess] = useState(false);

  // 2. HÀM XỬ LÝ: Thay đổi input chung
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    // Nếu là checkbox thì lấy giá trị 'checked', còn lại lấy 'value'
    const val = type === 'checkbox' ? checked : value;

    setSettings(prev => ({
      ...prev,     // Giữ lại các giá trị cũ
      [name]: val  // Cập nhật giá trị mới theo tên field (key)
    }));
  };

  // 3. HÀM XỬ LÝ: Lưu cài đặt
  const handleSave = () => {
    localStorage.setItem('userSettings', JSON.stringify(settings));
    setShowSuccess(true);

    // Tắt thông báo sau 2 giây
    setTimeout(() => setShowSuccess(false), 2000);
  };

  return (
    // Thêm class theme vào container để CSS bắt được (light/dark)
    <div className={`settings-container theme-${settings.theme}`}>
      <h2>⚙️ Cài Đặt Người Dùng</h2>

      <div className="form-group">
        <label>Tên hiển thị:</label>
        <input
          type="text"
          name="name"
          value={settings.name}
          onChange={handleChange}
          placeholder="Nhập tên của bạn"
        />
      </div>

      <div className="form-group">
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={settings.email}
          onChange={handleChange}
          placeholder="email@example.com"
        />
      </div>

      <div className="form-group">
        <label>Ngôn ngữ:</label>
        <select name="language" value={settings.language} onChange={handleChange}>
          <option value="vi">Tiếng Việt 🇻🇳</option>
          <option value="en">English 🇺🇸</option>
          <option value="jp">日本語 🇯🇵</option>
        </select>
      </div>

      <div className="form-group">
        <label>Giao diện:</label>
        <div className="radio-group">
          <label className="radio-label">
            <input
              type="radio"
              name="theme"
              value="light"
              checked={settings.theme === 'light'}
              onChange={handleChange}
            />
            ☀️ Sáng
          </label>
          <label className="radio-label">
            <input
              type="radio"
              name="theme"
              value="dark"
              checked={settings.theme === 'dark'}
              onChange={handleChange}
            />
            🌙 Tối
          </label>
        </div>
      </div>

      <div className="form-group checkbox-group">
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="notifications"
            checked={settings.notifications}
            onChange={handleChange}
          />
          🔔 Nhận thông báo qua Email
        </label>
      </div>

      <button className="btn-save" onClick={handleSave}>
        Lưu Cài Đặt
      </button>

      {/* Thông báo thành công */}
      {showSuccess && <div className="success-msg">✅ Đã lưu cài đặt!</div>}
    </div>
  );
};

export default UserSettings;