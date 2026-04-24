import { useState } from 'react';
import Skeleton from './Skeleton';

const LazyImage = ({ src, alt, className = '' }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded ? <Skeleton className="absolute inset-0 h-full w-full" /> : null}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition duration-700 ${
          loaded ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
        }`}
      />
    </div>
  );
};

export default LazyImage;
