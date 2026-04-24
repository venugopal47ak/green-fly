import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Container from '../components/common/Container';
import SectionHeading from '../components/common/SectionHeading';
import ProductCard from '../components/common/ProductCard';
import EmptyState from '../components/common/EmptyState';
import PageSkeleton from '../components/common/PageSkeleton';
import ProductFilters from '../components/products/ProductFilters';
import { useAppContext } from '../hooks/useAppContext';

const ProductsPage = () => {
  const { filteredProducts, productsLoading, setSearch } = useAppContext();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tag = params.get('tag');
    if (tag) {
      setSearch(tag);
    }
  }, [location.search]);

  if (productsLoading) {
    return <PageSkeleton cards={8} />;
  }

  return (
    <section className="page-pad py-8 sm:py-12">
      <Container>
        <div className="mb-8">
          <SectionHeading
            eyebrow="Organic collection"
            title="Premium products for a healthier lifestyle."
            description="Explore our curated range of honey, ghee, oils, and spices. Hand-picked and naturally processed for pure goodness."
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
          <ProductFilters />
          <div>
            <div className="mb-4 flex items-center justify-between">
              <p className="rounded-full bg-[#fff1bf] px-4 py-2 text-sm font-semibold text-moss">
                Showing {filteredProducts.length} products
              </p>
            </div>
            {filteredProducts.length ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No products matched your filters"
                description="Try adjusting the search term, type, price range, or spicy level to discover more achar jars."
              />
            )}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ProductsPage;
