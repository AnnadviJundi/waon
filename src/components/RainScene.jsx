export default function RainScene({ imageUrl }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="background-image-layer absolute inset-0 animate-[waon-background-in_900ms_ease-out]"
        data-testid="background-image"
        key={imageUrl}
        style={{ backgroundImage: `url("${imageUrl}")` }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(152,167,166,0.12),transparent_35%),linear-gradient(180deg,rgba(16,17,16,0.18)_0%,rgba(15,14,16,0.52)_100%)]" />
      <div className="absolute inset-0 bg-black/30" />
      <div className="absolute inset-0 shadow-[inset_0_0_160px_rgba(0,0,0,0.45)]" />
    </div>
  );
}
