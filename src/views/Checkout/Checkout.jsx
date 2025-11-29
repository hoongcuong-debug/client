// src/views/Checkout/Checkout.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white p-10 rounded-xl shadow-2xl max-w-lg w-full text-center">
        <h1 className="text-3xl font-bold text-green-600 mb-4">Thanh Toán</h1>
        <p className="text-lg mb-6">Cảm ơn! Chức năng nhập thông tin và xác nhận đang được xây dựng.</p>
        <button 
            onClick={() => navigate('/cart')} 
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
        >
            Quay lại Giỏ hàng
        </button>
      </div>
    </div>
  );
}