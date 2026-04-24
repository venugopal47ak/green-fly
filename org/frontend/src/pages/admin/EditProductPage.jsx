import { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductForm from '../../components/admin/ProductForm';
import EmptyState from '../../components/common/EmptyState';
import { useAppContext } from '../../hooks/useAppContext';

const EditProductPage = () => {
  const { id } = useParams();
  const { products, updateProduct } = useAppContext();
  const navigate = useNavigate();
  const product = useMemo(
    () => products.find((item) => item.id === id),
    [products, id],
  );

  if (!product) {
    return (
      <EmptyState
        title="Product not found"
        description="This admin product could not be located."
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="section-shell p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-clay">
          Edit product
        </p>
        <h1 className="mt-4 font-display text-4xl text-ink">{product.title}</h1>
      </div>
      <ProductForm
        initialValues={product}
        submitLabel="Update product"
        onSubmit={async (values) => {
          const success = await updateProduct(product.id, values);
          if (success) {
            navigate('/admin/products');
          }
        }}
      />
    </div>
  );
};

export default EditProductPage;
