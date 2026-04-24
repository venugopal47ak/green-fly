import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import ProductTable from '../../components/admin/ProductTable';

const ManageProductsPage = () => (
  <div className="space-y-6">
    <div className="section-shell flex items-center justify-between p-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-clay">
          Manage products
        </p>
        <h1 className="mt-4 font-display text-4xl text-ink">Edit or delete listings</h1>
      </div>
      <Link
        to="/admin/products/add"
        className="btn-accent flex items-center gap-2"
      >
        <Plus size={18} />
        Add Product
      </Link>
    </div>
    <ProductTable />
  </div>
);

export default ManageProductsPage;
