// src/components/Header.jsx
import { useState } from 'react'; // <--- ĐÃ THÊM DÒNG NÀY ĐỂ KHẮC PHỤC LỖI CRITICAL
import { Link } from 'react-router-dom';
import { Search, MapPin, ShoppingCart, User, Menu, Phone, Truck, LayoutGrid } from 'lucide-react';

// 1. IMPORT MENU
import CategoryMenu from '../views/Home/CategoryMenu.jsx';


const Header = () => {
    // 2. KHỞI TẠO STATE
    const [showMenu, setShowMenu] = useState(false);

    return (
        <>
            <header className="bg-[#d70018] text-white sticky top-0 z-50 shadow-md relative">
                <div className="container mx-auto px-3 py-2">
                    <div className="flex items-center justify-between gap-2 lg:gap-4">
                        
                        {/* Logo */}
                        <div className="flex items-center gap-2">
                            <button className="lg:hidden p-1"><Menu className="w-6 h-6" /></button>
                            <Link to="/" className="flex-shrink-0 flex flex-col items-start mr-1">
                                <span className="text-xl md:text-2xl font-bold leading-none tracking-tighter">cellphoneS</span>
                                <span className="text-[10px] opacity-90 hidden sm:block">Điện thoại - Laptop - Tablet - Phụ kiện</span>
                            </Link>
                        </div>

                        {/* NÚT DANH MỤC */}
                        <div className="hidden lg:block relative">
                            <button 
                                onClick={() => setShowMenu(!showMenu)} 
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition select-none ${showMenu ? 'bg-white/20' : 'bg-[#be1e2d] hover:bg-white/10'}`}
                            >
                                <LayoutGrid size={20} />
                                <span className="text-xs font-bold">Danh mục</span>
                            </button>

                            {/* MENU DROPDOWN */}
                            {showMenu && (
                                <div className="absolute top-[115%] left-0 w-[230px] z-50 animate-in fade-in zoom-in-95 duration-200">
                                    <div className="bg-white rounded-xl shadow-2xl border border-gray-100">
                                        <CategoryMenu />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Search Bar */}
                        <div className="flex-1 max-w-xl hidden md:block relative z-50">
                            <div className="relative">
                                <input type="text" placeholder="Bạn cần tìm gì?" className="w-full pl-4 pr-10 py-2 rounded-lg bg-white text-black text-sm focus:outline-none focus:ring-2 focus:ring-white/50" />
                                <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#d70018]"><Search className="w-4 h-4" /></button>
                            </div>
                        </div>

                        {/* ICONS RIGHT */}
                        <div className="flex items-center gap-1 lg:gap-2 text-[10px] lg:text-xs font-medium">
                            <a href="tel:18002097" className="hidden xl:flex flex-col items-center hover:bg-white/10 p-1.5 rounded-lg transition">
                                <Phone className="w-5 h-5 mb-0.5" /><div className="text-center leading-tight"><span>1800.2097</span></div>
                            </a>
                            <a href="#" className="hidden lg:flex flex-col items-center hover:bg-white/10 p-1.5 rounded-lg transition">
                                <MapPin className="w-5 h-5 mb-0.5" /><div className="text-center leading-tight"><span>Cửa hàng gần bạn</span></div>
                            </a>
                            <a href="#" className="hidden lg:flex flex-col items-center hover:bg-white/10 p-1.5 rounded-lg transition">
                                <Truck className="w-5 h-5 mb-0.5" /><div className="text-center leading-tight"><span>Tra cứu đơn hàng</span></div>
                            </a>
                            
                            {/* GIỎ HÀNG (ĐÃ SỬA LỖI LẶP LẠI) */}
                            <Link to="/cart" className="flex flex-col items-center hover:bg-white/10 p-1.5 rounded-lg transition relative">
                                <div className="relative">
                                    <ShoppingCart className="w-5 h-5 mb-0.5" />
                                    <span className="absolute -top-1 -right-2 bg-yellow-400 text-[#d70018] text-[9px] font-bold px-1 rounded-full border border-[#d70018]">0</span>
                                </div>
                                <span>Giỏ hàng</span>
                            </Link>
                            
                            {/* SMEMBER */}
                            <Link to="/login" className="flex flex-col items-center hover:bg-white/10 p-1.5 rounded-lg transition">
                                <div className="bg-white/20 p-0.5 rounded-full mb-0.5"><User className="w-4 h-4" /></div>
                                <span>Smember</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            {/* OVERLAY */}
            {showMenu && (
                <div 
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
                    onClick={() => setShowMenu(false)}
                ></div>
            )}
        </>
    );
};

export default Header;