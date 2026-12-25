import { useEffect, useRef, useState } from 'react';

interface OptimizedImageProps {
  webp?: string;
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
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [jpg, webp]);

  return (
    <picture className={`block overflow-hidden ${className}`} onClick={onClick}>
      {webp && <source srcSet={webp} type="image/webp" />}
      <img
        ref={imgRef}
        src={jpg}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        className={`block transition-opacity duration-700 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </picture>
  );
}
