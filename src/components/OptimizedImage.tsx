import { useState } from 'react';

interface OptimizedImageProps {
  webp: string;
  jpg: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  onClick?: () => void;
}

export function OptimizedImage({
  webp,
  jpg,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  onClick,
}: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <picture className={`block overflow-hidden ${className}`} onClick={onClick}>
      <source srcSet={webp} type="image/webp" />
      <img
        src={jpg}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        className={`transition-opacity duration-700 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </picture>
  );
}
