// src/views/Cart/Cart.jsx
import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Trash2, Gift, Shield } from 'lucide-react';

const IMG_BASE_URL = 'http://localhost:3004/uploads/';

// Đã loại bỏ INITIAL_CART_DATA vì bây giờ ta dùng localStorage

export default function Cart() {
  const navigate = useNavigate();

  // FIX 1: Tải dữ liệu giỏ hàng từ Local Storage khi khởi tạo (Lazy Initializer)
  const [cartItems, setCartItems] = useState(() => {
    try {
      const storedCart = localStorage.getItem('cart');
      return storedCart ? JSON.parse(storedCart) : [];
    } catch (error) {
      console.error("Lỗi đọc LocalStorage", error);
      return [];
    }
  });

  // FIX 2: Tự động lưu dữ liệu vào LocalStorage mỗi khi cartItems thay đổi
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Hàm tính tổng tiền các sản phẩm đã chọn
  const totalPrice = useMemo(() => {
    return cartItems.reduce((total, item) => {
      if (item.checked) {
        return total + item.price * item.quantity;
      }
      return total;
    }, 0);
  }, [cartItems]);

  // Hàm định dạng tiền tệ
  const formatMoney = (amount) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
  };

  // Hàm thay đổi số lượng
  const updateQuantity = (id, delta) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  // Hàm loại bỏ sản phẩm
  const removeItem = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  // Hàm toggle chọn sản phẩm
  const toggleCheck = (id) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  // Hàm chọn/bỏ chọn tất cả
  const toggleCheckAll = (check) => {
    setCartItems(prevItems =>
      prevItems.map(item => ({ ...item, checked: check }))
    );
  };
  
  if (cartItems.length === 0) {
      return (
          <div className="bg-[#f4f6f8] min-h-screen pt-16 text-center">
              <h1 className="text-2xl font-bold text-gray-800 mb-4">Giỏ hàng trống</h1>
              <p className="text-gray-500 mb-6">Chưa có sản phẩm nào được thêm vào giỏ hàng.</p>
              <button 
                  onClick={() => navigate('/')} 
                  className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition font-medium"
              >
                  Tiếp tục mua sắm
              </button>
          </div>
      );
  }


  return (
    <div className="bg-[#f4f6f8] min-h-screen pt-4 pb-16 font-sans">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Header Giỏ hàng */}
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate('/')} className="flex items-center gap-2 text-gray-700 hover:text-red-600 transition font-medium">
            <ArrowLeft size={20} /> Quay lại
          </button>
          <h1 className="text-2xl font-bold text-gray-800">Giỏ hàng của bạn</h1>
          <div className="w-20"></div> {/* Spacer */}
        </div>

        {/* Danh sách sản phẩm trong giỏ */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          
          {/* Action Bar */}
          <div className="flex justify-between items-center pb-4 border-b border-gray-100 mb-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <input 
                type="checkbox" 
                checked={cartItems.every(item => item.checked)}
                onChange={(e) => toggleCheckAll(e.target.checked)}
                className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
              />
              <span>Bỏ chọn tất cả</span>
            </div>
            <button className="text-red-500 text-sm hover:text-red-600">
              Xóa sản phẩm đã chọn
            </button>
          </div>
          
          {/* List Item */}
          {cartItems.map(item => (
            <div key={item.id} className="border-b border-gray-100 py-4 last:border-b-0">
              <div className="flex gap-4 items-start">
                <input 
                  type="checkbox" 
                  checked={item.checked}
                  onChange={() => toggleCheck(item.id)}
                  className="w-5 h-5 mt-1 text-red-600 border-gray-300 rounded focus:ring-red-500"
                />
                
                {/* Ảnh sản phẩm */}
                <Link to={`/product/${item.id}`} className="w-20 h-20 flex-shrink-0">
                  <img src={IMG_BASE_URL + item.thumbnail} alt={item.name} className="w-full h-full object-contain" />
                </Link>

                {/* Chi tiết và khuyến mãi */}
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div className="pr-4">
                      <h3 className="text-base font-semibold text-gray-800">{item.name}</h3>
                      <p className="text-lg font-bold text-[#d70018] mt-1">{formatMoney(item.price)}</p>
                    </div>
                    
                    {/* Nút Xóa */}
                    <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500 transition">
                      <Trash2 size={20} />
                    </button>
                  </div>

                  {/* Controls và khuyến mãi */}
                  <div className="mt-3 flex justify-between items-end">
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden h-9">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="px-3 text-gray-600 hover:bg-gray-100 border-r"
                      >-</button>
                      <span className="px-3 text-sm font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="px-3 text-gray-600 hover:bg-gray-100 border-l"
                      >+</button>
                    </div>

                    {/* Khuyến mãi */}
                    <div className="text-xs text-gray-600 space-y-1 w-1/2">
                      <p className="text-[#d70018] font-semibold flex items-center gap-1">
                        <Gift size={14} /> Khuyến mãi hấp dẫn:
                      </p>
                      {item.promotions && item.promotions.map((promo, idx) => (
                          <p key={idx} className="ml-5 text-[11px] list-disc">
                            • {promo}
                          </p>
                      ))}
                    </div>
                  </div>
                  
                  {/* Bảo hành upsell */}
                  <div className="mt-4 border-t pt-3 flex justify-between items-center">
                    <p className="text-sm font-medium flex items-center gap-2">
                       <Shield size={18} className="text-green-500" />
                       Bảo vệ toàn diện với Bảo hành mở rộng
                    </p>
                    <button className="text-sm text-blue-600 hover:text-blue-800">
                      chọn gói &gt;
                    </button>
                  </div>

                </div>
              </div>
            </div>
          ))}
          
          {/* Tạm tính và Checkout */}
          <div className="pt-6 flex justify-between items-center">
            <div className="text-lg font-medium text-gray-700">Tạm tính:</div>
            <div className="text-2xl font-bold text-[#d70018]">
              {formatMoney(totalPrice)}
            </div>
          </div>
          
          <button 
            className="w-full mt-4 bg-[#d70018] text-white font-bold py-4 rounded-xl text-lg hover:bg-[#c40016] transition shadow-lg"
            onClick={() => navigate('/checkout')} // Sửa lại để đi đến trang Checkout
          >
            MUA NGAY
          </button>

        </div>
      </div>
    </div>
  );
}