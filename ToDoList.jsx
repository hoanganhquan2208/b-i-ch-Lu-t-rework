// src/TodoList.jsx
import React, { useState, useEffect } from 'react';
import './TodoList.css'; // Import file CSS tạo ở Bước 2

function TodoList() {
  // 1. STATE INPUT: Quản lý nội dung người dùng đang nhập
  const [inputText, setInputText] = useState('');

  // 2. STATE DANH SÁCH: Khởi tạo dữ liệu từ LocalStorage
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      try {
        return JSON.parse(savedTodos);
      } catch (error) {
        return []; // Nếu dữ liệu lỗi, trả về mảng rỗng
      }
    }
    return []; // Mặc định là mảng rỗng
  });

  // 3. EFFECT: Tự động lưu vào LocalStorage mỗi khi danh sách thay đổi
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // --- CÁC HÀM XỬ LÝ LOGIC ---

  // Thêm công việc mới
  const handleAddTodo = () => {
    if (inputText.trim() === '') {
      alert("Vui lòng nhập nội dung công việc!");
      return;
    }

    const newTodo = {
      id: Date.now(), // Tạo ID duy nhất dựa trên thời gian
      text: inputText,
      completed: false
    };

    setTodos([...todos, newTodo]); // Thêm vào cuối danh sách
    setInputText(''); // Xóa ô nhập liệu
  };

  // Xử lý phím Enter khi nhập
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAddTodo();
    }
  };

  // Xóa công việc
  const handleDeleteTodo = (id) => {
    // Lọc ra những việc có ID KHÁC với ID cần xóa
    const newTodos = todos.filter(todo => todo.id !== id);
    setTodos(newTodos);
  };

  // Đánh dấu hoàn thành (Toggle)
  const handleToggleTodo = (id) => {
    const newTodos = todos.map(todo => {
      if (todo.id === id) {
        // Đảo ngược trạng thái completed
        return { ...todo, completed: !todo.completed };
      }
      return todo;
    });
    setTodos(newTodos);
  };

  return (
    <div className="todo-container">
      <h2>📝 Danh Sách Công Việc</h2>

      {/* Khu vực nhập liệu */}
      <div className="input-group">
        <input
          type="text"
          placeholder="Nhập công việc cần làm..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="btn-add" onClick={handleAddTodo}>
          Thêm
        </button>
      </div>

      {/* Danh sách công việc */}
      <ul className="todo-list">
        {todos.length === 0 && <li className="empty-msg">Chưa có công việc nào!</li>}
        
        {todos.map((todo) => (
          <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            
            {/* Checkbox & Text */}
            <div className="todo-content" onClick={() => handleToggleTodo(todo.id)}>
              <input 
                type="checkbox" 
                checked={todo.completed} 
                readOnly // Chỉ để hiển thị, sự kiện click xử lý ở div cha
              />
              <span className="todo-text">{todo.text}</span>
            </div>

            {/* Nút Xóa */}
            <button 
              className="btn-delete" 
              onClick={() => handleDeleteTodo(todo.id)}
              aria-label="Xóa công việc"
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;