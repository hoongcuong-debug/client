
import { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';

const CATEGORY_MAP = {
  phone: 1, 
  tablet: 2,
  laptop: 3,
};


const PRODUCTS_API = import.meta.env.VITE_API_SHOW_PRODUCTS || 'http://localhost:3004/products/';

export default function ProductSection({ title, category, bg = 'bg-white' }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // SỬ DỤNG BIẾN MÔI TRƯỜNG MỚI
        const res = await axios.get(PRODUCTS_API);
        
        // Dữ liệu nằm trong res.data.products 
        const all = res.data.products || []; 

        const catId = CATEGORY_MAP[category];
        const filtered = catId
          ? all.filter((p) => p.categoryId == catId)
          : all;

        setProducts(filtered.slice(0, 10));
      } catch (err) {
        console.error('Lỗi tải sản phẩm:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [category]);

  if (loading) return <div className="p-4 text-center">Đang tải...</div>;

  return (
    <section className={`${bg} rounded-xl shadow-sm p-4 mb-4`}>
      <h2 className="text-xl font-bold mb-4 uppercase text-gray-800">{title}</h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {products.map((p) => (
          <ProductCard key={p.idProduct} product={p} />
        ))}
      </div>
    </section>
  );
}