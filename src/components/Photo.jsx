import photos from '../content/photos.json'

export default function Photo({ name, alt, sizes = '100vw', priority = false, className = '' }) {
  const { widths, width, height } = photos[name]
  const src = (w) => `/images/${name}-${w}.webp`

  return (
    <img
      className={`photo ${className}`}
      src={src(widths[1])}
      srcSet={widths.map((w) => `${src(w)} ${w}w`).join(', ')}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  )
}
