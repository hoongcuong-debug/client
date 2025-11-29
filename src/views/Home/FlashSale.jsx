
import { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';
import { Flame } from 'lucide-react';

const PRODUCTS_API = import.meta.env.VITE_API_SHOW_PRODUCTS || 'http://localhost:3004/products/';

export default function FlashSale() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchFlashSale = async () => {
      try {
        // SỬ DỤNG BIẾN MÔI TRƯỜNG MỚI
        const res = await axios.get(PRODUCTS_API);
        
        // Lấy mảng products từ object trả về
        const all = res.data.products || [];
        
        // Lọc sản phẩm có giảm giá
        const flash = all.filter(p => p.discountPercent > 0).slice(0, 5);
        setProducts(flash);
      } catch (err) {
        console.error(err);
      }
    };
    fetchFlashSale();
  }, []);

  if (products.length === 0) return null;

  return (
    <div className="my-6">
      {/* Header Flash Sale màu đỏ */}
      <div className="bg-[#d70018] rounded-t-xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Flame className="text-yellow-400 fill-yellow-400 animate-pulse" />
          <h2 className="text-white text-xl font-bold italic">FLASH SALE</h2>
        </div>
        <div className="text-white text-sm font-medium">
          Kết thúc trong: <span className="bg-black/20 px-2 py-1 rounded">23:59:59</span>
        </div>
      </div>

      {/* List sản phẩm */}
      <div className="bg-white rounded-b-xl shadow-sm p-4 border border-t-0">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {products.map((p) => (
            <ProductCard key={p.idProduct} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}