export default function RainScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="window-frame absolute inset-[7%] rounded-[2rem] border border-clay/10 bg-white/[0.02]" />
      <div className="rain-layer absolute inset-0" />
      <div className="rain-layer rain-layer-delayed absolute inset-0 opacity-40" />
      <div className="absolute inset-[7%] rounded-[2rem] shadow-[inset_0_0_0_1px_rgba(188,153,130,0.06)]" />
    </div>
  );
}
