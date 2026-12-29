import { images } from '../data';

export default function Photo({ id, alt, className = '' }: { id: string; alt: string; className?: string }) {
  const image = images[id];
  return image ? (
    <img className={`photo ${className}`} src={image.file} alt={alt} loading="lazy" />
  ) : (
    <div className={`photo photo-empty ${className}`} aria-hidden="true" />
  );
}
