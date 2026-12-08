// Responsive WebP image from /images/<name>-{640,960,1280}.webp (old short names are mapped to the new descriptive ones)
import { LEGACY_IMAGES } from '../../data/imageAliases.js';

export default function Img({ name: given, alt, className = '', sizes = '(max-width: 760px) 100vw, 50vw', eager = false, ...rest }) {
  const name = LEGACY_IMAGES[given] || given;
  return (
    <img
      className={className}
      src={`/images/${name}-1280.webp`}
      srcSet={`/images/${name}-640.webp 640w, /images/${name}-960.webp 960w, /images/${name}-1280.webp 1280w`}
      sizes={sizes} alt={alt} width="1280" height="853"
      loading={eager ? 'eager' : 'lazy'} decoding="async" {...rest}
    />
  );
}
