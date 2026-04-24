import { Link } from 'react-router-dom';
import { Edit2, Trash2 } from 'lucide-react';
import { formatCurrency } from '../../utils/currency';
import { useAppContext } from '../../hooks/useAppContext';

const ProductTable = () => {
  const { products, deleteProduct } = useAppContext();

  const handleDelete = (id, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      deleteProduct(id);
    }
  };

  return (
    <div className="section-shell overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-[#f6ede2] text-xs font-bold uppercase tracking-wider text-clay">
            <tr>
              <th className="px-6 py-4">Product</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Rating</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#dbc9b6]/30">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-[#fcf8f4] transition-colors">
                <td className="px-6 py-4 font-medium text-ink">{product.title}</td>
                <td className="px-6 py-4 text-ink/70">{product.category}</td>
                <td className="px-6 py-4 text-ink/80">{formatCurrency(product.price)}</td>
                <td className="px-6 py-4 text-ink/80">{product.rating}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/admin/products/edit/${product.id}`}
                      className="p-2 text-clay hover:bg-clay/10 rounded-lg transition-colors"
                    >
                      <Edit2 className="h-5 w-5" />
                    </Link>
                    <button 
                      onClick={() => handleDelete(product.id, product.title)}
                      className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductTable;
