const marqueeItems = [
  "RED CLAY COURTS",
  "MORNING & EVENING BATCHES",
  "JUNIOR TOURNAMENT PATHWAY",
  "FLOODLIT NIGHT SESSIONS",
  "1-ON-1 PRIVATE COACHING",
  "FOOTWORK & CONDITIONING",
  "BEGINNER TO HIGH-PERFORMANCE",
  "WEEKEND MATCH PLAY",
];

export default function MarqueeBanner() {
  return (
    <div className="relative overflow-hidden border-b border-charcoal-border bg-clay py-3.5 text-chalk">
      <div className="animate-marquee flex items-center">
        {/* Render twice for a seamless infinite loop */}
        {[...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div key={idx} className="flex shrink-0 items-center">
            <span className="px-6 font-display text-lg font-bold uppercase tracking-[0.16em]">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-optic" />
          </div>
        ))}
      </div>
    </div>
  );
}