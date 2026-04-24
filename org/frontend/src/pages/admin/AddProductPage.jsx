import { useNavigate } from 'react-router-dom';
import ProductForm from '../../components/admin/ProductForm';
import { useAppContext } from '../../hooks/useAppContext';

const AddProductPage = () => {
  const { addProduct } = useAppContext();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="section-shell p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-clay">
          Add product
        </p>
        <h1 className="mt-4 font-display text-4xl text-ink">Create a new listing</h1>
      </div>
      <ProductForm
        submitLabel="Save product"
        onSubmit={async (values, isFormData) => {
          const success = await addProduct(values, isFormData);
          if (success) {
            navigate('/admin/products');
          }
        }}
      />
    </div>
  );
};

export default AddProductPage;
