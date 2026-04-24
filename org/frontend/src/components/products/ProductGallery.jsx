import { useState } from 'react';
import LazyImage from '../common/LazyImage';

const ProductGallery = ({ images, title }) => {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="space-y-4">
      <div className="rustic-card overflow-hidden p-3">
        <div className="group overflow-hidden rounded-[28px]">
          <LazyImage
            src={activeImage}
            alt={title}
            className="h-[420px] transition duration-700 group-hover:scale-105"
          />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {images.map((image) => (
          <button
            key={image}
            type="button"
            onClick={() => setActiveImage(image)}
            className={`overflow-hidden rounded-[24px] border p-1 transition ${
              activeImage === image
                ? 'border-moss bg-[#f7efcf]'
                : 'border-[#eadbb8] bg-white'
            }`}
          >
            <LazyImage src={image} alt={title} className="h-28 rounded-[20px]" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductGallery;
