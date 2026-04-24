import { Link } from 'react-router-dom';
import Container from '../components/common/Container';

const NotFoundPage = () => (
  <section className="page-pad py-14">
    <Container>
      <div className="section-shell px-6 py-16 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-clay">
          404
        </p>
        <h1 className="mt-4 font-display text-5xl text-ink">Page not found</h1>
        <p className="mx-auto mt-4 max-w-xl subtle-copy">
          The page you requested does not exist in this storefront.
        </p>
        <div className="mt-8">
          <Link to="/" className="btn-primary">
            Return home
          </Link>
        </div>
      </div>
    </Container>
  </section>
);

export default NotFoundPage;
