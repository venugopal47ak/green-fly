import { Search, SlidersHorizontal } from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext';
import { formatCurrency } from '../../utils/currency';

const spicyOptions = ['All', 'Mild', 'Medium', 'Hot'];

const ProductFilters = () => {
  const { filters, categories, setSearch, updateFilter, resetFilters } =
    useAppContext();

  return (
    <aside className="rustic-card sticky top-24 h-fit p-5">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-moss" />
          <h3 className="font-semibold text-ink">Search & filter</h3>
        </div>
        <button
          type="button"
          onClick={resetFilters}
          className="text-sm font-semibold text-clay transition hover:text-moss"
        >
          Reset
        </button>
      </div>

      <div className="space-y-6">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">Search</span>
          <div className="relative">
            <Search
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-moss/45"
            />
            <input
              value={filters.search}
              onChange={(event) => setSearch(event.target.value)}
              className="input-field pl-11"
              placeholder="Search achar"
            />
          </div>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">Type</span>
          <select
            value={filters.category}
            onChange={(event) => updateFilter('category', event.target.value)}
            className="input-field"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">
            Max price: {formatCurrency(filters.price)}
          </span>
          <input
            type="range"
            min="20"
            max="80"
            step="2"
            value={filters.price}
            onChange={(event) => updateFilter('price', Number(event.target.value))}
            className="w-full accent-moss"
          />
        </label>

        <div>
          <span className="mb-3 block text-sm font-semibold text-ink">
            Spicy level 🌶️
          </span>
          <div className="grid gap-2">
            {spicyOptions.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => updateFilter('spicyLevel', value)}
                className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                  filters.spicyLevel === value
                    ? 'border-moss bg-[#f1f2d8] text-moss'
                    : 'border-[#e4d7b2] bg-white text-ink/70 hover:border-moss/40'
                }`}
              >
                <span>{value}</span>
                <span className="text-base">
                  {value === 'Mild' ? '🌶️' : value === 'Medium' ? '🌶️🌶️' : value === 'Hot' ? '🌶️🌶️🌶️' : 'All'}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default ProductFilters;
