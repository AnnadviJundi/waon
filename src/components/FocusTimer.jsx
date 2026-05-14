export default function FocusTimer() {
  return (
    <section className="w-full rounded-[1.5rem] border border-clay/10 bg-white/[0.03] p-4 text-right">
      <div className="font-serifjp text-3xl text-clay">25:00</div>
      <button
        aria-label="Start timer"
        className="mt-3 rounded-full border border-clay/10 px-4 py-1 text-sm text-sage transition"
        type="button"
      >
        Start
      </button>
    </section>
  );
}
