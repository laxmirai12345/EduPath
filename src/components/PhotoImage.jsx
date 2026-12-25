export default function PhotoImage({ src, alt, className = '' }) {
  return (
    <div className={`photo-frame ${className}`}>
      <img src={src} alt={alt} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; }} />
    </div>
  );
}
