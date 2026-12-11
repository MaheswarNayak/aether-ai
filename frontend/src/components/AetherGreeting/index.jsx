/**
 * Empty-chat headline for Aether AI.
 */
export default function AetherGreeting() {
  return (
    <div className="flex flex-col items-center text-center mb-10 select-none aether-fade-up">
      <h1 className="aether-gradient-text text-[28px] md:text-[40px] leading-tight font-semibold tracking-[-0.03em]">
        Welcome to Aether AI.
      </h1>
      <p className="mt-3 text-sm md:text-base font-medium tracking-[0.18em] uppercase text-[#94A3B8] light:text-slate-500">
        Private. Local. Instant.
      </p>
    </div>
  );
}
