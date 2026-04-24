import { useEffect, useState } from 'react';
import { Upload } from 'lucide-react';
import { categories } from '../../data/mockData';
import { imageService } from '../../services/api';

const baseForm = {
  title: '',
  category: categories[0],
  price: 20,
  originalPrice: 25,
  rating: 4.5,
  reviews: 10,
  badge: 'NEW',
  tag: 'new',
  spicyLevel: 'Medium',
  ingredients: '',
  description: '',
  details: '',
  imageUrl: '',
  sizeOne: '250g',
  sizeOnePrice: 20,
  sizeTwo: '500g',
  sizeTwoPrice: 35,
};

const ProductForm = ({ initialValues, onSubmit, submitLabel }) => {
  const [form, setForm] = useState(baseForm);
  const [preview, setPreview] = useState('');
  const [files, setFiles] = useState([]);

  useEffect(() => {
    if (!initialValues) return;
    setForm({
      title: initialValues.title,
      category: initialValues.category,
      price: initialValues.price,
      originalPrice: initialValues.originalPrice,
      rating: initialValues.rating,
      reviews: initialValues.reviews,
      badge: initialValues.badge,
      tag: initialValues.tag,
      spicyLevel: initialValues.spicyLevel || 'Medium',
      ingredients: initialValues.ingredients?.join(', ') || '',
      description: initialValues.description,
      details: initialValues.details,
      imageUrl: initialValues.images[0],
      sizeOne: initialValues.sizes[0]?.label || '250g',
      sizeOnePrice: initialValues.sizes[0]?.price || initialValues.price,
      sizeTwo: initialValues.sizes[1]?.label || '500g',
      sizeTwoPrice: initialValues.sizes[1]?.price || initialValues.originalPrice,
    });
    setPreview(imageService.optimize(initialValues.images[0]));
  }, [initialValues]);

  const handleChange = (event) => {
    const { name, value, files: selectedFiles } = event.target;
    if (name === 'imageFiles') {
      const fileList = Array.from(selectedFiles);
      setFiles(fileList);
      if (fileList[0]) {
        setPreview(URL.createObjectURL(fileList[0]));
      }
      return;
    }
    setForm((current) => ({ ...current, [name]: value }));
    if (name === 'imageUrl') {
      setPreview(imageService.optimize(value));
    }
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('category', form.category);
      formData.append('price', form.price);
      formData.append('originalPrice', form.originalPrice);
      formData.append('rating', form.rating);
      formData.append('reviews', form.reviews);
      formData.append('badge', form.badge);
      formData.append('tag', form.tag);
      formData.append('spicyLevel', form.spicyLevel);
      formData.append('ingredients', form.ingredients);
      formData.append('description', form.description);
      formData.append('details', form.details);
      formData.append('sizes', JSON.stringify([
        { label: form.sizeOne, price: Number(form.sizeOnePrice) },
        { label: form.sizeTwo, price: Number(form.sizeTwoPrice) },
      ]));
      
      if (files.length > 0) {
        files.forEach((file) => {
          formData.append('images', file);
        });
      } else {
        formData.append('imageUrl', form.imageUrl);
      }
      
      await onSubmit(formData, true);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="section-shell p-6">
      <fieldset disabled={isSubmitting} className="space-y-6">
        <div className="grid gap-5 lg:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">Title</span>
          <input
            required
            name="title"
            value={form.title}
            onChange={handleChange}
            className="input-field"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">Category</span>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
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
          <span className="mb-2 block text-sm font-semibold text-ink">Base price</span>
          <input
            required
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            className="input-field"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">Original price</span>
          <input
            required
            type="number"
            name="originalPrice"
            value={form.originalPrice}
            onChange={handleChange}
            className="input-field"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">Offer label</span>
          <input
            required
            name="badge"
            value={form.badge}
            onChange={handleChange}
            className="input-field"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">Tag</span>
          <input
            required
            name="tag"
            value={form.tag}
            onChange={handleChange}
            className="input-field"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">Spicy level</span>
          <select
            name="spicyLevel"
            value={form.spicyLevel}
            onChange={handleChange}
            className="input-field"
          >
            {['Mild', 'Medium', 'Hot'].map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">Rating</span>
          <input
            required
            type="number"
            min="1"
            max="5"
            step="0.1"
            name="rating"
            value={form.rating}
            onChange={handleChange}
            className="input-field"
          />
        </label>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">
            Product Images
          </span>
          <div className="relative">
            <Upload
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/45"
            />
            <input
              type="file"
              multiple
              name="imageFiles"
              onChange={handleChange}
              className="input-field cursor-pointer pl-11 file:hidden pt-2"
            />
          </div>
          <p className="mt-2 text-xs text-clay">Select up to 5 images for Cloudinary upload</p>
        </label>

        <div className="overflow-hidden rounded-[28px] border border-[#dbc9b6] bg-[#f6ede2] p-3">
          <div className="mb-2 text-sm font-semibold text-ink">Image preview</div>
          {preview ? (
            <img
              src={preview}
              alt="Preview"
              className="h-44 w-full rounded-[20px] object-cover"
            />
          ) : (
            <div className="flex h-44 items-center justify-center rounded-[20px] border border-dashed border-[#cfbba5] text-sm text-ink/50">
              Image preview appears here
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-4">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">Size 1</span>
          <input
            required
            name="sizeOne"
            value={form.sizeOne}
            onChange={handleChange}
            className="input-field"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">Price 1</span>
          <input
            required
            type="number"
            name="sizeOnePrice"
            value={form.sizeOnePrice}
            onChange={handleChange}
            className="input-field"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">Size 2</span>
          <input
            required
            name="sizeTwo"
            value={form.sizeTwo}
            onChange={handleChange}
            className="input-field"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">Price 2</span>
          <input
            required
            type="number"
            name="sizeTwoPrice"
            value={form.sizeTwoPrice}
            onChange={handleChange}
            className="input-field"
          />
        </label>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">
            Ingredients
          </span>
          <textarea
            required
            name="ingredients"
            rows="4"
            value={form.ingredients}
            onChange={handleChange}
            className="input-field"
            placeholder="Raw mango, mustard oil, fenugreek, red chili"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">
            Short description
          </span>
          <textarea
            required
            name="description"
            rows="4"
            value={form.description}
            onChange={handleChange}
            className="input-field"
          />
        </label>
        <label className="block lg:col-span-2">
          <span className="mb-2 block text-sm font-semibold text-ink">Details</span>
          <textarea
            required
            name="details"
            rows="4"
            value={form.details}
            onChange={handleChange}
            className="input-field"
          />
        </label>
      </div>

      <div className="mt-6">
        <button type="submit" className="btn-accent">
          {submitLabel}
        </button>
            </div>
      </fieldset>
    </form>
  );
};

export default ProductForm;
