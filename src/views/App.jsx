// src/views/App.jsx
import { Routes, Route } from 'react-router-dom'; // <--- Import cái này để hết lỗi "Routes is not defined"

// Import Components dùng chung (Lùi 1 cấp để ra khỏi folder views)
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

// Import các trang
import Home from './Home/Home.jsx';
import Login from './Auth/Login.jsx';
import Register from './Auth/Register.jsx';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#f4f4f4]">
      
      {/* 1. Header luôn hiện */}
      <Header />

      {/* 2. Phần nội dung thay đổi (Routes) */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>

      {/* 3. Footer luôn hiện */}
      <Footer />
      
    </div>
  );
}

export default App;