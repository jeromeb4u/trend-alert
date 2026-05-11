const stats = [
  { value: "12,000+", label: "Creators using TrendAlert" },
  { value: "2.4M", label: "Trends detected" },
  { value: "47 min", label: "Average time saved per day" },
  { value: "YouTube + TikTok", label: "Platforms covered" },
];

export default function Stats() {
  return (
    <section className="py-16 px-6 bg-surface border-y border-border">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <div key={i} className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-1">{s.value}</div>
            <div className="text-sm text-muted">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}