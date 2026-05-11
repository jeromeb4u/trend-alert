const testimonials = [
  {
    quote:
      "Caught the 'AI meal prep' trend 3 days before it went viral. Made 4 videos, hit 800K combined views. Without TrendAlert I wouldn't have known until it was everywhere.",
    name: "Sarah Chen",
    handle: "@sarahchen_youtube",
    niche: "Plant-based cooking",
    metric: "800K views",
  },
  {
    quote:
      "I spend 20 minutes a day on TrendAlert and save probably 2 hours of scrolling through stuff that doesn't matter. The content angle suggestions are the real differentiator.",
    name: "Marcus Rodriguez",
    handle: "@marcusgaming_",
    niche: "Gaming",
    metric: "20 min/day",
  },
  {
    quote:
      "The trend age indicator alone is worth the price. I've watched other creators hop on trends that were already 3 days old. Now I know exactly how fresh a trend is before I commit.",
    name: "Priya Nair",
    handle: "@priyafitness_life",
    niche: "Fitness",
    metric: "3 early wins",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-6 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            Creators who caught it first.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-surface border border-border rounded-xl p-6 flex flex-col gap-4 hover:border-primary/40 transition-all"
            >
              <p className="text-sm leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted">{t.handle}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-muted">{t.niche}</div>
                  <div className="text-xs font-bold text-success">{t.metric}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}